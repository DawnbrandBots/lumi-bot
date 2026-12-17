import { channelMention, MessageFlags, roleMention, userMention } from "discord.js";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import type { TAdminRepository } from "../../../../src/application/admin/repositories.types.ts";
import type { TDiscord } from "../../../../src/application/discord/types.ts";
import pingRole from "../../../../src/application/lfg/useCases/pingRole.ts";
import { COMMAND_HANDLERS } from "../../../../src/composition/presentation/commands/handlers.ts";
import withPartialCommandDependencies from "../../commands/withPartialCommandDependencies.ts";
import { ECommandKind } from "../../../../src/composition/presentation/commands/kinds.ts";
import {
    LFG_CANNOT_PING_EVERYONE_DESCRIPTION,
    LFG_NO_CHANNEL_TO_PING_DESCRIPTION,
    LFG_ROLE_NOT_CONFIGURED_DESCRIPTION,
    LFG_ROLE_TO_PING_DELETED_DESCRIPTION,
} from "../../../../src/presentation/discord/commands/lfg/constants.ts";
import {
    GUILD_ID,
    USER_ID,
    PUBLIC_CHANNEL_ID,
    OTHER_CHANNEL_ID,
    ROLE_ID,
    getInteractionFixture,
    getGuildConfigFixture,
} from "./fixtures.ts";

const runCommand = withPartialCommandDependencies(COMMAND_HANDLERS[ECommandKind.LFG_PING]);

const NOW = new Date("2026-06-16T12:00:00.000Z");

type ReplyArg = {
    readonly allowedMentions?: unknown;
    readonly content?: unknown;
    readonly embeds?: readonly { readonly description?: string }[];
    readonly flags?: unknown;
};

type SetLfgRoleLastPingedAtMock = ReturnType<typeof getSetLfgRoleLastPingedAtMock>;

function getSetLfgRoleLastPingedAtMock() {
    return vi.fn<TAdminRepository["setLfgRoleLastPingedAt"]>();
}

function getPingUseCaseFixture({
    discord,
    channel,
    lfgRole = null,
    lfgRoleLastPingedAt = null,
    lfgRolePingCooldownMinutes = undefined,
    setLfgRoleLastPingedAt = getSetLfgRoleLastPingedAtMock(),
}: {
    readonly discord: TDiscord;
    readonly channel: string | null;
    readonly lfgRole?: string | null;
    readonly lfgRoleLastPingedAt?: Date | null;
    readonly lfgRolePingCooldownMinutes?: number;
    readonly setLfgRoleLastPingedAt?: SetLfgRoleLastPingedAtMock;
}) {
    const guildConfig = channel
        ? { lfgChannel: channel, lfgRolePingCooldownMinutes: lfgRolePingCooldownMinutes ?? null, lfgRoles: [] }
        : null;
    return {
        ...getGuildConfigFixture(channel, lfgRolePingCooldownMinutes),
        lfg: {
            pingRole: pingRole.bind(undefined, {
                repositories: {
                    admin: {
                        getGuildConfig: () => guildConfig,
                        getLfgRole: () =>
                            lfgRole
                                ? { role: lfgRole, lastPingedAt: lfgRoleLastPingedAt?.toISOString() ?? null }
                                : null,
                        setLfgRoleLastPingedAt,
                    },
                },
                discord,
            }),
        },
    };
}

describe("/lfg ping", () => {
    beforeEach(() => {
        vi.useFakeTimers({ toFake: ["Date"] });
        vi.setSystemTime(NOW);
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    test("lfg ping replies ephemerally when no LFG channel is configured", async () => {
        const { discord, channelFetch, interaction, reply, roleFetch } = getInteractionFixture({
            channelId: OTHER_CHANNEL_ID,
        });
        const useCases = getPingUseCaseFixture({ discord, channel: null });

        await runCommand({ useCases }, interaction);

        expect(reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                embeds: [expect.objectContaining({ description: LFG_NO_CHANNEL_TO_PING_DESCRIPTION })],
            }),
        );
        expect(channelFetch).not.toHaveBeenCalled();
        expect(roleFetch).not.toHaveBeenCalled();
    });

    test("lfg ping replies ephemerally when the configured LFG channel no longer exists", async () => {
        const { discord, channelFetch, interaction, reply, roleFetch } = getInteractionFixture({
            channelId: OTHER_CHANNEL_ID,
            channelExists: false,
        });
        const useCases = getPingUseCaseFixture({ discord, channel: PUBLIC_CHANNEL_ID, lfgRole: ROLE_ID });

        await runCommand({ useCases }, interaction);

        expect(channelFetch).toHaveBeenCalledWith(PUBLIC_CHANNEL_ID);
        expect(reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                embeds: [expect.objectContaining({ description: LFG_NO_CHANNEL_TO_PING_DESCRIPTION })],
            }),
        );
        expect(roleFetch).not.toHaveBeenCalled();
    });

    test("lfg ping replies ephemerally when the requested role is not configured", async () => {
        const { discord, channelFetch, interaction, reply, roleFetch } = getInteractionFixture({
            channelId: OTHER_CHANNEL_ID,
        });
        const useCases = getPingUseCaseFixture({ discord, channel: PUBLIC_CHANNEL_ID });

        await runCommand({ useCases }, interaction);

        expect(channelFetch).toHaveBeenCalledWith(PUBLIC_CHANNEL_ID);
        expect(reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                embeds: [expect.objectContaining({ description: LFG_ROLE_NOT_CONFIGURED_DESCRIPTION })],
            }),
        );
        expect(roleFetch).not.toHaveBeenCalled();
    });

    test("lfg ping replies ephemerally when the requested role is everyone", async () => {
        const setLfgRoleLastPingedAt = getSetLfgRoleLastPingedAtMock();
        const { discord, channelFetch, interaction, reply, roleFetch } = getInteractionFixture({
            channelId: OTHER_CHANNEL_ID,
            roleId: GUILD_ID,
        });
        const useCases = getPingUseCaseFixture({
            discord,
            channel: PUBLIC_CHANNEL_ID,
            lfgRole: GUILD_ID,
            setLfgRoleLastPingedAt,
        });

        await runCommand({ useCases }, interaction);

        expect(channelFetch).toHaveBeenCalledWith(PUBLIC_CHANNEL_ID);
        expect(reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                embeds: [expect.objectContaining({ description: LFG_CANNOT_PING_EVERYONE_DESCRIPTION })],
            }),
        );
        expect(roleFetch).not.toHaveBeenCalled();
        expect(setLfgRoleLastPingedAt).not.toHaveBeenCalled();
    });

    test("lfg ping replies ephemerally when the configured role no longer exists", async () => {
        const setLfgRoleLastPingedAt = getSetLfgRoleLastPingedAtMock();
        const { discord, channelFetch, interaction, reply, roleFetch } = getInteractionFixture({
            channelId: OTHER_CHANNEL_ID,
            roleExists: false,
        });
        const useCases = getPingUseCaseFixture({
            discord,
            channel: PUBLIC_CHANNEL_ID,
            lfgRole: ROLE_ID,
            setLfgRoleLastPingedAt,
        });

        await runCommand({ useCases }, interaction);

        expect(channelFetch).toHaveBeenCalledWith(PUBLIC_CHANNEL_ID);
        expect(roleFetch).toHaveBeenCalledWith(ROLE_ID);
        expect(reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                embeds: [expect.objectContaining({ description: LFG_ROLE_TO_PING_DELETED_DESCRIPTION })],
            }),
        );
        expect(setLfgRoleLastPingedAt).not.toHaveBeenCalled();
    });

    test("lfg ping respects the per-guild cooldown", async () => {
        const setLfgRoleLastPingedAt = getSetLfgRoleLastPingedAtMock();
        const { discord, interaction, reply } = getInteractionFixture({
            channelId: OTHER_CHANNEL_ID,
        });
        const useCases = getPingUseCaseFixture({
            discord,
            channel: PUBLIC_CHANNEL_ID,
            lfgRole: ROLE_ID,
            lfgRoleLastPingedAt: new Date(),
            lfgRolePingCooldownMinutes: 30,
            setLfgRoleLastPingedAt,
        });

        await runCommand({ useCases }, interaction);

        const response = reply.mock.calls[0]?.[0] as ReplyArg | undefined;
        expect(response?.flags).toEqual([MessageFlags.Ephemeral]);
        expect(response?.embeds?.[0]?.description).toContain(roleMention(ROLE_ID));
        expect(response?.embeds?.[0]?.description).toContain("again on");
        expect(setLfgRoleLastPingedAt).not.toHaveBeenCalled();
    });

    test("lfg ping uses configured cooldown minutes", async () => {
        const setLfgRoleLastPingedAt = getSetLfgRoleLastPingedAtMock();
        const { discord, interaction, reply } = getInteractionFixture({
            channelId: OTHER_CHANNEL_ID,
        });
        const useCases = getPingUseCaseFixture({
            discord,
            channel: PUBLIC_CHANNEL_ID,
            lfgRole: ROLE_ID,
            lfgRoleLastPingedAt: new Date(Date.now() - 31 * 60 * 1000),
            lfgRolePingCooldownMinutes: 45,
            setLfgRoleLastPingedAt,
        });

        await runCommand({ useCases }, interaction);

        const response = reply.mock.calls[0]?.[0] as ReplyArg | undefined;
        expect(response?.flags).toEqual([MessageFlags.Ephemeral]);
        expect(response?.embeds?.[0]?.description).toContain("again on");
        expect(setLfgRoleLastPingedAt).not.toHaveBeenCalled();
    });

    test("lfg ping treats zero cooldown minutes as no cooldown", async () => {
        const setLfgRoleLastPingedAt = getSetLfgRoleLastPingedAtMock().mockResolvedValue(undefined);
        const send = vi.fn().mockResolvedValue({});
        const { discord, interaction } = getInteractionFixture({
            channelId: OTHER_CHANNEL_ID,
            send,
        });
        const useCases = getPingUseCaseFixture({
            discord,
            channel: PUBLIC_CHANNEL_ID,
            lfgRole: ROLE_ID,
            lfgRoleLastPingedAt: new Date(Date.now() - 31 * 60 * 1000),
            lfgRolePingCooldownMinutes: 0,
            setLfgRoleLastPingedAt,
        });

        await runCommand({ useCases }, interaction);

        expect(send).toHaveBeenCalled();
        expect(setLfgRoleLastPingedAt).toHaveBeenCalledWith({
            guildId: GUILD_ID,
            roleId: ROLE_ID,
            date: NOW,
        });
    });

    test.each([
        { name: "succeeds", send: () => Promise.resolve({}) },
        { name: "fails", send: () => Promise.reject(new Error("Cannot send to the LFG channel")) },
    ])("lfg ping replies ephemerally and records the timestamp when sending $name", async (entry) => {
        const setLfgRoleLastPingedAt = getSetLfgRoleLastPingedAtMock().mockResolvedValue(undefined);
        const send = vi.fn(entry.send);
        const { discord, channelFetch, interaction, reply } = getInteractionFixture({
            channelId: OTHER_CHANNEL_ID,
            send,
        });
        const useCases = getPingUseCaseFixture({
            discord,
            channel: PUBLIC_CHANNEL_ID,
            lfgRole: ROLE_ID,
            lfgRoleLastPingedAt: new Date(Date.now() - 31 * 60 * 1000),
            setLfgRoleLastPingedAt,
        });

        await runCommand({ useCases }, interaction);

        expect(channelFetch).toHaveBeenCalledWith(PUBLIC_CHANNEL_ID);
        expect(send).toHaveBeenCalledExactlyOnceWith(
            expect.objectContaining({
                content: `${roleMention(ROLE_ID)} people, ${userMention(USER_ID)} is looking for a room!`,
                allowedMentions: { roles: [ROLE_ID], users: [USER_ID] },
            }),
        );
        const response = reply.mock.calls[0]?.[0] as ReplyArg | undefined;
        expect(response?.flags).toEqual([MessageFlags.Ephemeral]);
        expect(response?.embeds?.[0]?.description).toBe(
            `${roleMention(ROLE_ID)} pinged in ${channelMention(PUBLIC_CHANNEL_ID)}.`,
        );
        expect(setLfgRoleLastPingedAt).toHaveBeenCalledWith({
            guildId: GUILD_ID,
            roleId: ROLE_ID,
            date: NOW,
        });
        expect(setLfgRoleLastPingedAt).toHaveBeenCalledBefore(send);
    });

    test("lfg ping replies publicly in the LFG channel and records the timestamp", async () => {
        const setLfgRoleLastPingedAt = getSetLfgRoleLastPingedAtMock().mockResolvedValue(undefined);
        const { discord, channelFetch, interaction, reply, send } = getInteractionFixture({
            channelId: PUBLIC_CHANNEL_ID,
        });
        const useCases = getPingUseCaseFixture({
            discord,
            channel: PUBLIC_CHANNEL_ID,
            lfgRole: ROLE_ID,
            lfgRoleLastPingedAt: new Date(Date.now() - 31 * 60 * 1000),
            setLfgRoleLastPingedAt,
        });

        await runCommand({ useCases }, interaction);

        expect(channelFetch).toHaveBeenCalledWith(PUBLIC_CHANNEL_ID);
        expect(send).not.toHaveBeenCalled();
        const response = reply.mock.calls[0]?.[0] as ReplyArg | undefined;
        expect(response?.content).toBe(
            `${roleMention(ROLE_ID)} people, ${userMention(USER_ID)} is looking for a room!`,
        );
        expect(response?.allowedMentions).toEqual({ roles: [ROLE_ID], users: [USER_ID] });
        expect(response).not.toHaveProperty("flags");
        expect(setLfgRoleLastPingedAt).toHaveBeenCalledWith({
            guildId: GUILD_ID,
            roleId: ROLE_ID,
            date: NOW,
        });
    });
});
