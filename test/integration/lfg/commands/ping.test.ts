import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import type { TAdminRepository } from "../../../../src/application/admin/repositories.types.ts";
import type { TDiscord } from "../../../../src/application/discord/types.ts";
import pingRole from "../../../../src/application/lfg/useCases/pingRole.ts";
import { COMMANDS } from "../../../../src/composition/presentation/commands.ts";
import {
    GUILD_ID,
    PUBLIC_CHANNEL_ID,
    OTHER_CHANNEL_ID,
    ROLE_ID,
    getInteractionFixture,
    getGuildConfigFixture,
} from "./fixtures.ts";

const NOW = new Date("2026-06-16T12:00:00.000Z");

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
        const { discord, channelFetch, interaction, roleFetch } = getInteractionFixture({
            channelId: OTHER_CHANNEL_ID,
        });
        const useCases = getPingUseCaseFixture({ discord, channel: null });

        const replies = await COMMANDS.lfg.ping({ useCases }, interaction);

        expect(replies).toMatchSnapshot();
        expect(channelFetch).not.toHaveBeenCalled();
        expect(roleFetch).not.toHaveBeenCalled();
    });

    test("lfg ping replies ephemerally when the configured LFG channel no longer exists", async () => {
        const { discord, channelFetch, interaction, roleFetch } = getInteractionFixture({
            channelId: OTHER_CHANNEL_ID,
            channelExists: false,
        });
        const useCases = getPingUseCaseFixture({ discord, channel: PUBLIC_CHANNEL_ID, lfgRole: ROLE_ID });

        const replies = await COMMANDS.lfg.ping({ useCases }, interaction);

        expect(channelFetch).toHaveBeenCalledWith(PUBLIC_CHANNEL_ID);
        expect(replies).toMatchSnapshot();
        expect(roleFetch).not.toHaveBeenCalled();
    });

    test("lfg ping replies ephemerally when the requested role is not configured", async () => {
        const { discord, channelFetch, interaction, roleFetch } = getInteractionFixture({
            channelId: OTHER_CHANNEL_ID,
        });
        const useCases = getPingUseCaseFixture({ discord, channel: PUBLIC_CHANNEL_ID });

        const replies = await COMMANDS.lfg.ping({ useCases }, interaction);

        expect(channelFetch).toHaveBeenCalledWith(PUBLIC_CHANNEL_ID);
        expect(replies).toMatchSnapshot();
        expect(roleFetch).not.toHaveBeenCalled();
    });

    test("lfg ping replies ephemerally when the requested role is everyone", async () => {
        const setLfgRoleLastPingedAt = getSetLfgRoleLastPingedAtMock();
        const { discord, channelFetch, interaction, roleFetch } = getInteractionFixture({
            channelId: OTHER_CHANNEL_ID,
            roleId: GUILD_ID,
        });
        const useCases = getPingUseCaseFixture({
            discord,
            channel: PUBLIC_CHANNEL_ID,
            lfgRole: GUILD_ID,
            setLfgRoleLastPingedAt,
        });

        const replies = await COMMANDS.lfg.ping({ useCases }, interaction);

        expect(channelFetch).toHaveBeenCalledWith(PUBLIC_CHANNEL_ID);
        expect(replies).toMatchSnapshot();
        expect(roleFetch).not.toHaveBeenCalled();
        expect(setLfgRoleLastPingedAt).not.toHaveBeenCalled();
    });

    test("lfg ping replies ephemerally when the configured role no longer exists", async () => {
        const setLfgRoleLastPingedAt = getSetLfgRoleLastPingedAtMock();
        const { discord, channelFetch, interaction, roleFetch } = getInteractionFixture({
            channelId: OTHER_CHANNEL_ID,
            roleExists: false,
        });
        const useCases = getPingUseCaseFixture({
            discord,
            channel: PUBLIC_CHANNEL_ID,
            lfgRole: ROLE_ID,
            setLfgRoleLastPingedAt,
        });

        const replies = await COMMANDS.lfg.ping({ useCases }, interaction);

        expect(channelFetch).toHaveBeenCalledWith(PUBLIC_CHANNEL_ID);
        expect(roleFetch).toHaveBeenCalledWith(ROLE_ID);
        expect(replies).toMatchSnapshot();
        expect(setLfgRoleLastPingedAt).not.toHaveBeenCalled();
    });

    test("lfg ping respects the per-guild cooldown", async () => {
        const setLfgRoleLastPingedAt = getSetLfgRoleLastPingedAtMock();
        const { discord, interaction } = getInteractionFixture({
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

        const replies = await COMMANDS.lfg.ping({ useCases }, interaction);

        expect(replies).toMatchSnapshot();
        expect(setLfgRoleLastPingedAt).not.toHaveBeenCalled();
    });

    test("lfg ping uses configured cooldown minutes", async () => {
        const setLfgRoleLastPingedAt = getSetLfgRoleLastPingedAtMock();
        const { discord, interaction } = getInteractionFixture({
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

        const replies = await COMMANDS.lfg.ping({ useCases }, interaction);

        expect(replies).toMatchSnapshot();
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

        const replies = await COMMANDS.lfg.ping({ useCases }, interaction);

        expect({ replies, announcements: send.mock.calls }).toMatchSnapshot();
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
        const { discord, channelFetch, interaction } = getInteractionFixture({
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

        const replies = await COMMANDS.lfg.ping({ useCases }, interaction);

        expect(channelFetch).toHaveBeenCalledWith(PUBLIC_CHANNEL_ID);
        expect(send.mock.calls).toMatchSnapshot("announcements");
        expect(replies).toMatchSnapshot();
        expect(setLfgRoleLastPingedAt).toHaveBeenCalledWith({
            guildId: GUILD_ID,
            roleId: ROLE_ID,
            date: NOW,
        });
        expect(setLfgRoleLastPingedAt).toHaveBeenCalledBefore(send);
    });

    test("lfg ping replies publicly in the LFG channel and records the timestamp", async () => {
        const setLfgRoleLastPingedAt = getSetLfgRoleLastPingedAtMock().mockResolvedValue(undefined);
        const { discord, channelFetch, interaction, send } = getInteractionFixture({
            channelId: PUBLIC_CHANNEL_ID,
        });
        const useCases = getPingUseCaseFixture({
            discord,
            channel: PUBLIC_CHANNEL_ID,
            lfgRole: ROLE_ID,
            lfgRoleLastPingedAt: new Date(Date.now() - 31 * 60 * 1000),
            setLfgRoleLastPingedAt,
        });

        const replies = await COMMANDS.lfg.ping({ useCases }, interaction);

        expect(channelFetch).toHaveBeenCalledWith(PUBLIC_CHANNEL_ID);
        expect(send).not.toHaveBeenCalled();
        expect(replies).toMatchSnapshot();
        expect(setLfgRoleLastPingedAt).toHaveBeenCalledWith({
            guildId: GUILD_ID,
            roleId: ROLE_ID,
            date: NOW,
        });
    });
});
