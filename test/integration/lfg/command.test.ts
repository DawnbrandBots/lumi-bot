import { channelMention, ChannelType, MessageFlags, roleMention, time, userMention } from "discord.js";
import { describe, expect, test, vi } from "vitest";
import { EAdminResultKind } from "../../../src/application/admin/types.ts";
import type { TAdminUseCases } from "../../../src/application/admin/useCases.types.ts";
import { ELfgResultKind } from "../../../src/application/lfg/types.ts";
import type { TLfgUseCases } from "../../../src/application/lfg/useCases.types.ts";
import getRegisteredCommand from "../../utils/getRegisteredCommand.ts";
import { SHOW_RESPONSE_OPTION_NAME } from "../../../src/presentation/discord/commands/constants.ts";
import {
    LFG_CANNOT_PING_EVERYONE_DESCRIPTION,
    LFG_CODE_OPTION_NAME,
    LFG_NO_CHANNEL_TO_PING_DESCRIPTION,
    LFG_ROLE_NOT_CONFIGURED_DESCRIPTION,
    LFG_ROLE_OPTION_NAME,
    LFG_ROLE_TO_PING_DELETED_DESCRIPTION,
} from "../../../src/presentation/discord/commands/lfg/constants.ts";
import {
    DISCORD_MESSAGE_NEGATIVE_COLOR,
    DISCORD_MESSAGE_POSITIVE_COLOR,
} from "../../../src/presentation/discord/constants.ts";
import { EMessageKind } from "../../../src/presentation/discord/message.types.ts";
import type { TLfgApplicationResult } from "../../../src/presentation/discord/commands/types/lfg.types.ts";
import { getInteractionFixture } from "../../utils/interaction.ts";

const GUILD_ID = "guild-1";
const USER_ID = "user-1";
const ROOM_CODE = "room";
const ROOM_ID = "room-id";
const PUBLIC_CHANNEL_ID = "public-channel";
const OTHER_CHANNEL_ID = "other-channel";
const ROLE_ID = "role-1";
const ANY_DATE: unknown = expect.any(Date);
const POSITIVE_RESULT = {
    kind: ELfgResultKind.ROOM_CREATED,
    value: {
        userId: USER_ID,
        room: { id: ROOM_ID, code: ROOM_CODE, ownerId: USER_ID, playerIds: [USER_ID] },
    },
} satisfies TLfgApplicationResult;

function getRoomCodeOption(name: string) {
    expect(name).toBe(LFG_CODE_OPTION_NAME);
    return ROOM_CODE;
}

function getResponseFixture(arg: {
    readonly channelId: string;
    readonly send?: ReturnType<typeof vi.fn>;
    readonly channelExists?: boolean;
    readonly showResponse?: boolean;
}) {
    const send = arg.send ?? vi.fn().mockResolvedValue({});
    const channelFetch = vi
        .fn()
        .mockResolvedValue((arg.channelExists ?? true) ? { type: ChannelType.GuildText, send } : null);

    const interaction = {
        ...getInteractionFixture(GUILD_ID),
        channelId: arg.channelId,
        user: { id: USER_ID },
        guild: { channels: { fetch: channelFetch } },
        options: { getBoolean: vi.fn().mockReturnValue(arg.showResponse ?? false) },
    };
    return { channelFetch, interaction, send };
}

function getRolePingFixture(
    arg: Parameters<typeof getResponseFixture>[0] & {
        readonly roleId?: string;
        readonly roleExists?: boolean;
    },
) {
    const fixture = getResponseFixture(arg);
    const roleId = arg.roleId ?? ROLE_ID;
    const roleFetch = vi.fn().mockResolvedValue((arg.roleExists ?? true) ? { id: roleId } : null);
    return {
        ...fixture,
        roleFetch,
        interaction: {
            ...fixture.interaction,
            guild: { ...fixture.interaction.guild, roles: { fetch: roleFetch } },
            options: {
                ...fixture.interaction.options,
                getRole: vi
                    .fn()
                    .mockImplementation((name: string) => (name === LFG_ROLE_OPTION_NAME ? { id: roleId } : null)),
            },
        },
    };
}

function getGuildConfigFixture(channel: string | null, lfgRolePingCooldownMinutes: number | null = null) {
    return {
        admin: {
            getGuildConfig: vi.fn<TAdminUseCases["getGuildConfig"]>().mockResolvedValue({
                kind: EAdminResultKind.LFG_GET_CONFIG,
                value: channel ? { lfgChannel: channel, lfgRolePingCooldownMinutes, lfgRoles: [] } : null,
            }),
        },
    };
}

function getPingUseCaseFixture(arg: {
    readonly channel: string | null;
    readonly lfgRole?: string | null;
    readonly lfgRoleLastPingedAt?: Date | null;
    readonly lfgRolePingCooldownMinutes?: number | null;
}) {
    return {
        admin: {
            ...getGuildConfigFixture(arg.channel, arg.lfgRolePingCooldownMinutes ?? null).admin,
            getLfgRoleConfig: vi.fn<TAdminUseCases["getLfgRoleConfig"]>().mockResolvedValue({
                kind: EAdminResultKind.LFG_GET_ROLE_CONFIG,
                value: arg.lfgRole
                    ? { role: arg.lfgRole, lastPingedAt: arg.lfgRoleLastPingedAt?.toISOString() ?? null }
                    : null,
            }),
            setLfgRoleLastPingedAt: vi.fn<TAdminUseCases["setLfgRoleLastPingedAt"]>().mockResolvedValue(undefined),
        },
    };
}

describe("lfg command", () => {
    test("does not ping when the LFG channel is not configured", async () => {
        const fixture = getGuildConfigFixture(null);
        const { interaction, send } = getResponseFixture({
            channelId: OTHER_CHANNEL_ID,
        });
        const pingCurrentRoom = vi.fn<TLfgUseCases["pingCurrentRoom"]>().mockResolvedValue({
            kind: ELfgResultKind.ROOM_PINGED,
            value: { room: { id: ROOM_ID, code: ROOM_CODE, ownerId: "owner", playerIds: ["owner"] } },
        });
        await getRegisteredCommand({ route: ["lfg", "ping-room"] })(
            { useCases: { ...fixture, lfg: { pingCurrentRoom } } },
            interaction,
        );
        expect(interaction.reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                embeds: [expect.objectContaining({ description: "LFG channel does not exist." })],
            }),
        );
        expect(send).not.toHaveBeenCalled();
    });

    test.each([PUBLIC_CHANNEL_ID, OTHER_CHANNEL_ID])("pings room players from %s", async (channelId) => {
        const fixture = getGuildConfigFixture(PUBLIC_CHANNEL_ID);
        const { interaction, send } = getResponseFixture({ channelId });
        const pingCurrentRoom = vi.fn<TLfgUseCases["pingCurrentRoom"]>().mockResolvedValue({
            kind: ELfgResultKind.ROOM_PINGED,
            value: {
                room: { id: ROOM_ID, code: ROOM_CODE, ownerId: USER_ID, playerIds: [USER_ID, "other-player"] },
            },
        });
        await getRegisteredCommand({ route: ["lfg", "ping-room"] })(
            { useCases: { ...fixture, lfg: { pingCurrentRoom } } },
            interaction,
        );
        expect(pingCurrentRoom).toHaveBeenCalledWith({
            guildId: GUILD_ID,
            user: { id: USER_ID },
        });
        const destination = channelId === PUBLIC_CHANNEL_ID ? interaction.reply : send;
        expect(destination).toHaveBeenCalledWith(
            expect.objectContaining({
                // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
                content: expect.stringContaining("<@other-player>"),
                allowedMentions: { parse: [], users: [USER_ID, "other-player"] },
            }),
        );
    });

    test("replies ephemerally when no channel is configured", async () => {
        const useCases = getGuildConfigFixture(null);
        const { channelFetch, interaction } = getResponseFixture({ channelId: OTHER_CHANNEL_ID });

        const createRoom = vi.fn<TLfgUseCases["createRoom"]>().mockResolvedValue(POSITIVE_RESULT);
        await getRegisteredCommand({ route: ["lfg", "create"] })(
            { useCases: { ...useCases, lfg: { createRoom } } },
            {
                ...interaction,
                options: {
                    ...interaction.options,
                    getString: getRoomCodeOption,
                },
            },
        );

        expect(interaction.reply).toHaveBeenCalledWith(expect.objectContaining({ flags: [MessageFlags.Ephemeral] }));
        expect(channelFetch).not.toHaveBeenCalled();
    });
    test("replies ephemerally and sends a public copy outside configured channel", async () => {
        const useCases = getGuildConfigFixture(PUBLIC_CHANNEL_ID);
        const send = vi.fn().mockResolvedValue({});
        const { channelFetch, interaction } = getResponseFixture({ channelId: OTHER_CHANNEL_ID, send });

        const createRoom = vi.fn<TLfgUseCases["createRoom"]>().mockResolvedValue(POSITIVE_RESULT);
        await getRegisteredCommand({ route: ["lfg", "create"] })(
            { useCases: { ...useCases, lfg: { createRoom } } },
            {
                ...interaction,
                options: {
                    ...interaction.options,
                    getString: getRoomCodeOption,
                },
            },
        );

        // TODO: we could just test the whole reply shape
        expect(interaction.reply).toHaveBeenCalledWith(expect.objectContaining({ flags: [MessageFlags.Ephemeral] }));
        expect(channelFetch).toHaveBeenCalledWith(PUBLIC_CHANNEL_ID);
        expect(send).toHaveBeenCalledWith(expect.objectContaining({ flags: [MessageFlags.IsComponentsV2] }));
    });

    test("replies publicly in the configured channel", async () => {
        const useCases = getGuildConfigFixture(PUBLIC_CHANNEL_ID);
        const { channelFetch, interaction } = getResponseFixture({ channelId: PUBLIC_CHANNEL_ID });

        const createRoom = vi.fn<TLfgUseCases["createRoom"]>().mockResolvedValue(POSITIVE_RESULT);
        await getRegisteredCommand({ route: ["lfg", "create"] })(
            { useCases: { ...useCases, lfg: { createRoom } } },
            {
                ...interaction,
                options: {
                    ...interaction.options,
                    getString: getRoomCodeOption,
                },
            },
        );

        // TODO: we could just test the whole reply shape
        expect(interaction.reply).toHaveBeenCalledWith(
            expect.objectContaining({ flags: [MessageFlags.IsComponentsV2] }),
        );
        expect(channelFetch).not.toHaveBeenCalled();
        expect(interaction.options.getBoolean).not.toHaveBeenCalled();
    });

    test("status replies publicly when requested", async () => {
        const useCases = getGuildConfigFixture(null);
        const { interaction } = getResponseFixture({
            channelId: OTHER_CHANNEL_ID,
            showResponse: true,
        });
        const getLfgStatus = vi.fn<TLfgUseCases["getLfgStatus"]>().mockResolvedValue({
            kind: ELfgResultKind.STATUS,
            value: { guildConfig: null, rooms: [] },
        });

        await getRegisteredCommand({ route: ["lfg", "status"] })(
            { useCases: { ...useCases, lfg: { getLfgStatus } } },
            interaction,
        );

        expect(interaction.reply).toHaveBeenCalledWith(
            expect.not.objectContaining({ flags: [MessageFlags.Ephemeral] }),
        );
        expect(interaction.options.getBoolean).toHaveBeenCalledWith(SHOW_RESPONSE_OPTION_NAME, false);
    });

    test("replies ephemerally to a non-positive result in the configured channel", async () => {
        const useCases = getGuildConfigFixture(PUBLIC_CHANNEL_ID);
        const { interaction } = getResponseFixture({ channelId: PUBLIC_CHANNEL_ID });

        const createRoom = vi
            .fn<TLfgUseCases["createRoom"]>()
            .mockResolvedValue({ kind: ELfgResultKind.INVALID_ROOM_CODE });
        await getRegisteredCommand({ route: ["lfg", "create"] })(
            { useCases: { ...useCases, lfg: { createRoom } } },
            {
                ...interaction,
                options: {
                    ...interaction.options,
                    getString: getRoomCodeOption,
                },
            },
        );

        expect(interaction.reply).toHaveBeenCalledWith(expect.objectContaining({ flags: [MessageFlags.Ephemeral] }));
    });

    test("changes the owned room code", async () => {
        const result = {
            kind: ELfgResultKind.ROOM_CODE_CHANGED,
            value: {
                oldCode: "old",
                newCode: ROOM_CODE,
            },
        } satisfies TLfgApplicationResult;
        const useCases = getGuildConfigFixture(null);
        const { interaction } = getResponseFixture({
            channelId: OTHER_CHANNEL_ID,
        });

        const changeOwnedRoomCode = vi.fn<TLfgUseCases["changeOwnedRoomCode"]>().mockResolvedValue(result);
        await getRegisteredCommand({ route: ["lfg", "change-code"] })(
            { useCases: { ...useCases, lfg: { changeOwnedRoomCode } } },
            {
                ...interaction,
                options: {
                    ...interaction.options,
                    getString: getRoomCodeOption,
                },
            },
        );

        expect(changeOwnedRoomCode).toHaveBeenCalledWith({
            guildId: GUILD_ID,
            owner: { id: USER_ID },
            newCode: ROOM_CODE,
        });
    });

    test("does not mirror error responses", async () => {
        const useCases = getGuildConfigFixture(PUBLIC_CHANNEL_ID);
        const { channelFetch, interaction } = getResponseFixture({ channelId: OTHER_CHANNEL_ID });

        const createRoom = vi
            .fn<TLfgUseCases["createRoom"]>()
            .mockResolvedValue({ kind: ELfgResultKind.INVALID_ROOM_CODE });
        await getRegisteredCommand({ route: ["lfg", "create"] })(
            { useCases: { ...useCases, lfg: { createRoom } } },
            {
                ...interaction,
                options: {
                    ...interaction.options,
                    getString: getRoomCodeOption,
                },
            },
        );

        expect(interaction.reply).toHaveBeenCalledWith(expect.objectContaining({ flags: [MessageFlags.Ephemeral] }));
        expect(channelFetch).not.toHaveBeenCalled();
    });

    test("does not mirror negative responses", async () => {
        const useCases = getGuildConfigFixture(PUBLIC_CHANNEL_ID);
        const { channelFetch, interaction } = getResponseFixture({ channelId: OTHER_CHANNEL_ID });

        const createRoom = vi
            .fn<TLfgUseCases["createRoom"]>()
            .mockResolvedValue({ kind: ELfgResultKind.INVALID_ROOM_CODE });
        await getRegisteredCommand({ route: ["lfg", "create"] })(
            { useCases: { ...useCases, lfg: { createRoom } } },
            {
                ...interaction,
                options: {
                    ...interaction.options,
                    getString: getRoomCodeOption,
                },
            },
        );

        expect(interaction.reply).toHaveBeenCalledWith(expect.objectContaining({ flags: [MessageFlags.Ephemeral] }));
        expect(channelFetch).not.toHaveBeenCalled();
    });

    test("lfg ping replies ephemerally when no LFG channel is configured", async () => {
        const useCases = getPingUseCaseFixture({ channel: null });
        const { channelFetch, interaction, roleFetch } = getRolePingFixture({
            channelId: OTHER_CHANNEL_ID,
        });

        await getRegisteredCommand({ route: ["lfg", "ping"] })({ useCases }, interaction);

        expect(useCases.admin.getLfgRoleConfig).not.toHaveBeenCalled();

        expect(interaction.reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                embeds: [expect.objectContaining({ description: LFG_NO_CHANNEL_TO_PING_DESCRIPTION })],
            }),
        );
        expect(channelFetch).not.toHaveBeenCalled();
        expect(roleFetch).not.toHaveBeenCalled();
    });

    test("lfg ping replies ephemerally when the configured LFG channel no longer exists", async () => {
        const useCases = getPingUseCaseFixture({ channel: PUBLIC_CHANNEL_ID });
        const { channelFetch, interaction, roleFetch } = getRolePingFixture({
            channelId: OTHER_CHANNEL_ID,
            channelExists: false,
        });

        await getRegisteredCommand({ route: ["lfg", "ping"] })({ useCases }, interaction);

        expect(useCases.admin.getLfgRoleConfig).not.toHaveBeenCalled();

        expect(channelFetch).toHaveBeenCalledWith(PUBLIC_CHANNEL_ID);
        expect(interaction.reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                embeds: [expect.objectContaining({ description: LFG_NO_CHANNEL_TO_PING_DESCRIPTION })],
            }),
        );
        expect(roleFetch).not.toHaveBeenCalled();
    });

    test("lfg ping replies ephemerally when the requested role is not configured", async () => {
        const useCases = getPingUseCaseFixture({ channel: PUBLIC_CHANNEL_ID });
        const { channelFetch, interaction, roleFetch } = getRolePingFixture({
            channelId: OTHER_CHANNEL_ID,
        });

        await getRegisteredCommand({ route: ["lfg", "ping"] })({ useCases }, interaction);

        expect(useCases.admin.getLfgRoleConfig).toHaveBeenCalledWith({ guildId: GUILD_ID, roleId: ROLE_ID });

        expect(channelFetch).toHaveBeenCalledWith(PUBLIC_CHANNEL_ID);
        expect(interaction.reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                embeds: [expect.objectContaining({ description: LFG_ROLE_NOT_CONFIGURED_DESCRIPTION })],
            }),
        );
        expect(roleFetch).not.toHaveBeenCalled();
    });

    test("lfg ping replies ephemerally when the requested role is everyone", async () => {
        const useCases = getPingUseCaseFixture({ channel: PUBLIC_CHANNEL_ID });
        const { channelFetch, interaction, roleFetch } = getRolePingFixture({
            channelId: OTHER_CHANNEL_ID,
            roleId: GUILD_ID,
        });

        await getRegisteredCommand({ route: ["lfg", "ping"] })({ useCases }, interaction);

        expect(useCases.admin.getLfgRoleConfig).not.toHaveBeenCalled();

        expect(channelFetch).toHaveBeenCalledWith(PUBLIC_CHANNEL_ID);
        expect(interaction.reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                embeds: [expect.objectContaining({ description: LFG_CANNOT_PING_EVERYONE_DESCRIPTION })],
            }),
        );
        expect(roleFetch).not.toHaveBeenCalled();
        expect(useCases.admin.setLfgRoleLastPingedAt).not.toHaveBeenCalled();
    });

    test("lfg ping replies ephemerally when the configured role no longer exists", async () => {
        const useCases = getPingUseCaseFixture({ channel: PUBLIC_CHANNEL_ID, lfgRole: ROLE_ID });
        const { channelFetch, interaction, roleFetch } = getRolePingFixture({
            channelId: OTHER_CHANNEL_ID,
            roleExists: false,
        });

        await getRegisteredCommand({ route: ["lfg", "ping"] })({ useCases }, interaction);

        expect(useCases.admin.getLfgRoleConfig).toHaveBeenCalledWith({ guildId: GUILD_ID, roleId: ROLE_ID });

        expect(channelFetch).toHaveBeenCalledWith(PUBLIC_CHANNEL_ID);
        expect(roleFetch).toHaveBeenCalledWith(ROLE_ID);
        expect(interaction.reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                embeds: [expect.objectContaining({ description: LFG_ROLE_TO_PING_DELETED_DESCRIPTION })],
            }),
        );
        expect(useCases.admin.setLfgRoleLastPingedAt).not.toHaveBeenCalled();
    });

    test("lfg ping respects the per-guild cooldown", async () => {
        const lastPingedAt = new Date();
        const useCases = getPingUseCaseFixture({
            channel: PUBLIC_CHANNEL_ID,
            lfgRolePingCooldownMinutes: 30,
            lfgRole: ROLE_ID,
            lfgRoleLastPingedAt: lastPingedAt,
        });
        const { interaction } = getRolePingFixture({
            channelId: OTHER_CHANNEL_ID,
        });

        await getRegisteredCommand({ route: ["lfg", "ping"] })({ useCases }, interaction);

        expect(useCases.admin.getLfgRoleConfig).toHaveBeenCalledWith({ guildId: GUILD_ID, roleId: ROLE_ID });

        expect(interaction.reply).toHaveBeenCalledWith({
            kind: EMessageKind.NEGATIVE,
            flags: [MessageFlags.Ephemeral],
            embeds: [
                {
                    color: DISCORD_MESSAGE_NEGATIVE_COLOR,
                    description: `${roleMention(ROLE_ID)} can be pinged again on ${time(new Date(lastPingedAt.getTime() + 30 * 60 * 1000))}.`,
                },
            ],
        });
        expect(useCases.admin.setLfgRoleLastPingedAt).not.toHaveBeenCalled();
    });

    test("lfg ping uses configured cooldown minutes", async () => {
        const lastPingedAt = new Date(Date.now() - 31 * 60 * 1000);
        const useCases = getPingUseCaseFixture({
            channel: PUBLIC_CHANNEL_ID,
            lfgRolePingCooldownMinutes: 45,
            lfgRole: ROLE_ID,
            lfgRoleLastPingedAt: lastPingedAt,
        });
        const { interaction } = getRolePingFixture({
            channelId: OTHER_CHANNEL_ID,
        });

        await getRegisteredCommand({ route: ["lfg", "ping"] })({ useCases }, interaction);

        expect(useCases.admin.getLfgRoleConfig).toHaveBeenCalledWith({ guildId: GUILD_ID, roleId: ROLE_ID });

        expect(interaction.reply).toHaveBeenCalledWith({
            kind: EMessageKind.NEGATIVE,
            flags: [MessageFlags.Ephemeral],
            embeds: [
                {
                    color: DISCORD_MESSAGE_NEGATIVE_COLOR,
                    description: `${roleMention(ROLE_ID)} can be pinged again on ${time(new Date(lastPingedAt.getTime() + 45 * 60 * 1000))}.`,
                },
            ],
        });
        expect(useCases.admin.setLfgRoleLastPingedAt).not.toHaveBeenCalled();
    });

    test("lfg ping treats zero cooldown minutes as no cooldown", async () => {
        const send = vi.fn().mockResolvedValue({});
        const useCases = getPingUseCaseFixture({
            channel: PUBLIC_CHANNEL_ID,
            lfgRolePingCooldownMinutes: 0,
            lfgRole: ROLE_ID,
            lfgRoleLastPingedAt: new Date(Date.now() - 31 * 60 * 1000),
        });
        const { interaction } = getRolePingFixture({
            channelId: OTHER_CHANNEL_ID,
            send,
        });

        await getRegisteredCommand({ route: ["lfg", "ping"] })({ useCases }, interaction);

        expect(useCases.admin.getLfgRoleConfig).toHaveBeenCalledWith({ guildId: GUILD_ID, roleId: ROLE_ID });

        expect(send).toHaveBeenCalled();
        expect(useCases.admin.setLfgRoleLastPingedAt).toHaveBeenCalledWith({
            guildId: GUILD_ID,
            roleId: ROLE_ID,
            date: ANY_DATE,
        });
    });

    test("lfg ping sends to the LFG channel, replies ephemerally, and records the timestamp", async () => {
        const send = vi.fn().mockResolvedValue({});
        const useCases = getPingUseCaseFixture({
            channel: PUBLIC_CHANNEL_ID,
            lfgRole: ROLE_ID,
            lfgRoleLastPingedAt: new Date(Date.now() - 31 * 60 * 1000),
        });
        const { channelFetch, interaction } = getRolePingFixture({
            channelId: OTHER_CHANNEL_ID,
            send,
        });

        await getRegisteredCommand({ route: ["lfg", "ping"] })({ useCases }, interaction);

        expect(useCases.admin.getLfgRoleConfig).toHaveBeenCalledWith({ guildId: GUILD_ID, roleId: ROLE_ID });

        expect(channelFetch).toHaveBeenCalledWith(PUBLIC_CHANNEL_ID);
        expect(send).toHaveBeenCalledWith({
            kind: EMessageKind.POSITIVE,
            content: `${roleMention(ROLE_ID)} people, ${userMention(USER_ID)} is looking for a room!`,
            allowedMentions: { roles: [ROLE_ID], users: [USER_ID] },
        });
        expect(interaction.reply).toHaveBeenCalledWith({
            kind: EMessageKind.POSITIVE,
            flags: [MessageFlags.Ephemeral],
            embeds: [
                {
                    color: DISCORD_MESSAGE_POSITIVE_COLOR,
                    description: `${roleMention(ROLE_ID)} pinged in ${channelMention(PUBLIC_CHANNEL_ID)}.`,
                },
            ],
        });
        expect(useCases.admin.setLfgRoleLastPingedAt).toHaveBeenCalledWith({
            guildId: GUILD_ID,
            roleId: ROLE_ID,
            date: ANY_DATE,
        });
    });

    test("lfg ping replies publicly in the LFG channel and records the timestamp", async () => {
        const useCases = getPingUseCaseFixture({
            channel: PUBLIC_CHANNEL_ID,
            lfgRole: ROLE_ID,
            lfgRoleLastPingedAt: new Date(Date.now() - 31 * 60 * 1000),
        });
        const { channelFetch, interaction, send } = getRolePingFixture({
            channelId: PUBLIC_CHANNEL_ID,
        });

        await getRegisteredCommand({ route: ["lfg", "ping"] })({ useCases }, interaction);

        expect(useCases.admin.getLfgRoleConfig).toHaveBeenCalledWith({ guildId: GUILD_ID, roleId: ROLE_ID });

        expect(channelFetch).toHaveBeenCalledWith(PUBLIC_CHANNEL_ID);
        expect(send).not.toHaveBeenCalled();
        expect(interaction.reply).toHaveBeenCalledWith({
            kind: EMessageKind.POSITIVE,
            content: `${roleMention(ROLE_ID)} people, ${userMention(USER_ID)} is looking for a room!`,
            allowedMentions: { roles: [ROLE_ID], users: [USER_ID] },
        });
        expect(useCases.admin.setLfgRoleLastPingedAt).toHaveBeenCalledWith({
            guildId: GUILD_ID,
            roleId: ROLE_ID,
            date: ANY_DATE,
        });
    });
});
