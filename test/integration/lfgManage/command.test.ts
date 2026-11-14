import { ChannelType, MessageFlags, userMention } from "discord.js";
import { describe, expect, test, vi } from "vitest";
import { EAdminResultKind } from "../../../src/application/admin/types.ts";
import type { TAdminUseCases } from "../../../src/application/admin/useCases.types.ts";
import type { TLfgUseCases } from "../../../src/application/lfg/useCases.types.ts";
import { ELfgResultKind } from "../../../src/application/lfg/types.ts";
import getRegisteredCommand from "../../utils/getRegisteredCommand.ts";
import { ELfgPlayerRemovalKind } from "../../../src/domain/lfg/models/playerRemoval.types.ts";
import {
    formatJoinButtonId,
    LFG_CODE_OPTION_NAME,
    LFG_NEW_CODE_OPTION_NAME,
    LFG_PLAYER_OPTION_NAME,
} from "../../../src/presentation/discord/commands/lfg/constants.ts";
import { getInteractionFixture } from "../../utils/interaction.ts";

const GUILD_ID = "guild-1";
const ADMIN_ID = "admin";
const PLAYER_ID = "player";
const ROOM_CODE = "room";
const ROOM_ID = "room-id";
const NEW_ROOM_CODE = "new-room";
const PUBLIC_CHANNEL_ID = "public-channel";
const OTHER_CHANNEL_ID = "other-channel";

function getResponseFixture({
    channelId = OTHER_CHANNEL_ID,
    guildId = GUILD_ID,
    send = vi.fn().mockResolvedValue({}),
}: {
    readonly channelId?: string;
    readonly guildId?: string | null;
    readonly send?: ReturnType<typeof vi.fn>;
} = {}) {
    const channelFetch = vi.fn().mockResolvedValue({ type: ChannelType.GuildText, send });

    const interaction = {
        ...getInteractionFixture(guildId),
        channelId,
        user: { id: ADMIN_ID },
        guild: {
            channels: {
                fetch: channelFetch,
            },
        },
        options: {
            getBoolean: vi.fn().mockReturnValue(false),
        },
    };

    return { channelFetch, interaction, send };
}

function getStringOption(name: string) {
    if (name === LFG_CODE_OPTION_NAME) return ROOM_CODE;
    if (name === LFG_NEW_CODE_OPTION_NAME) return NEW_ROOM_CODE;
    throw new Error(`Unexpected string option: ${name}`);
}

function getPlayerOption(name: string) {
    expect(name).toBe(LFG_PLAYER_OPTION_NAME);
    return { id: PLAYER_ID };
}

function getGuildConfigMock(channel: string | null = null) {
    return vi.fn<TAdminUseCases["getGuildConfig"]>().mockResolvedValue({
        kind: EAdminResultKind.LFG_GET_CONFIG,
        value: channel ? { lfgChannel: channel, lfgRoles: [], lfgRolePingCooldownMinutes: null } : null,
    });
}

describe("lfg-manage command", () => {
    test("does not ping when the LFG channel is not configured", async () => {
        const getGuildConfig = getGuildConfigMock(null);
        const pingRoom = vi.fn<TLfgUseCases["pingRoom"]>().mockResolvedValue({
            kind: ELfgResultKind.ROOM_PINGED,
            value: { room: { id: ROOM_ID, code: ROOM_CODE, ownerId: "owner", playerIds: ["owner"] } },
        });
        const { interaction, send } = getResponseFixture();
        await getRegisteredCommand({ route: ["lfg-manage", "ping-room"] })(
            { useCases: { admin: { getGuildConfig }, lfg: { pingRoom } } },
            { ...interaction, options: { ...interaction.options, getString: vi.fn().mockReturnValue(ROOM_CODE) } },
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
        const getGuildConfig = getGuildConfigMock(PUBLIC_CHANNEL_ID);
        const pingRoom = vi.fn<TLfgUseCases["pingRoom"]>().mockResolvedValue({
            kind: ELfgResultKind.ROOM_PINGED,
            value: {
                room: { id: ROOM_ID, code: ROOM_CODE, ownerId: ADMIN_ID, playerIds: [ADMIN_ID, "other-player"] },
            },
        });
        const { interaction, send } = getResponseFixture({ channelId });
        await getRegisteredCommand({ route: ["lfg-manage", "ping-room"] })(
            { useCases: { admin: { getGuildConfig }, lfg: { pingRoom } } },
            { ...interaction, options: { ...interaction.options, getString: vi.fn().mockReturnValue(ROOM_CODE) } },
        );
        const destination = channelId === PUBLIC_CHANNEL_ID ? interaction.reply : send;
        expect(destination).toHaveBeenCalledWith(
            expect.objectContaining({
                // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
                content: expect.stringContaining("<@other-player>"),
                allowedMentions: { parse: [], users: [ADMIN_ID, "other-player"] },
            }),
        );
        expect(pingRoom).toHaveBeenCalledWith({
            guildId: GUILD_ID,
            code: ROOM_CODE,
        });
    });

    test("rejects non-guild interactions", async () => {
        const getGuildConfig = getGuildConfigMock(null);
        const createRoom = vi
            .fn<TLfgUseCases["createRoom"]>()
            .mockResolvedValue({ kind: ELfgResultKind.INVALID_ROOM_CODE });
        const { interaction } = getResponseFixture({ guildId: null });

        await getRegisteredCommand({ route: ["lfg-manage", "create"] })(
            { useCases: { admin: { getGuildConfig }, lfg: { createRoom } } },
            {
                ...interaction,
                options: {
                    ...interaction.options,
                    getString: getStringOption,
                    getUser: getPlayerOption,
                },
            },
        );

        expect(interaction.reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: MessageFlags.Ephemeral,
                embeds: [expect.objectContaining({ description: "LFG management is only available in servers." })],
            }),
        );
        expect(getGuildConfig).not.toHaveBeenCalled();
        expect(createRoom).not.toHaveBeenCalled();
    });

    test.each([
        {
            name: "create",
            run: async (interaction, getGuildConfig) => {
                const createRoom = vi.fn<TLfgUseCases["createRoom"]>().mockResolvedValue({
                    kind: ELfgResultKind.ROOM_CREATED,
                    value: {
                        userId: PLAYER_ID,
                        room: { id: ROOM_ID, code: ROOM_CODE, ownerId: PLAYER_ID, playerIds: [PLAYER_ID] },
                    },
                });
                await getRegisteredCommand({ route: ["lfg-manage", "create"] })(
                    { useCases: { admin: { getGuildConfig }, lfg: { createRoom } } },
                    {
                        ...interaction,
                        options: {
                            ...interaction.options,
                            getString: getStringOption,
                            getUser: getPlayerOption,
                        },
                    },
                );
                expect(createRoom).toHaveBeenCalledWith({
                    guildId: GUILD_ID,
                    owner: { id: PLAYER_ID },
                    code: ROOM_CODE,
                });
            },
        },
        {
            name: "move",
            run: async (interaction, getGuildConfig) => {
                const movePlayerToRoomByCode = vi.fn<TLfgUseCases["movePlayerToRoomByCode"]>().mockResolvedValue({
                    kind: ELfgResultKind.ROOM_JOINED,
                    value: {
                        userId: PLAYER_ID,
                        room: { id: ROOM_ID, code: ROOM_CODE, ownerId: PLAYER_ID, playerIds: [PLAYER_ID] },
                    },
                });
                await getRegisteredCommand({ route: ["lfg-manage", "move"] })(
                    { useCases: { admin: { getGuildConfig }, lfg: { movePlayerToRoomByCode } } },
                    {
                        ...interaction,
                        options: {
                            ...interaction.options,
                            getString: getStringOption,
                            getUser: getPlayerOption,
                        },
                    },
                );
                expect(movePlayerToRoomByCode).toHaveBeenCalledWith({
                    guildId: GUILD_ID,
                    user: { id: PLAYER_ID },
                    code: ROOM_CODE,
                });
            },
        },
        {
            name: "change-code",
            run: async (interaction, getGuildConfig) => {
                const changeRoomCode = vi.fn<TLfgUseCases["changeRoomCode"]>().mockResolvedValue({
                    kind: ELfgResultKind.ROOM_CODE_CHANGED,
                    value: {
                        oldCode: ROOM_CODE,
                        newCode: NEW_ROOM_CODE,
                    },
                });
                await getRegisteredCommand({ route: ["lfg-manage", "change-code"] })(
                    { useCases: { admin: { getGuildConfig }, lfg: { changeRoomCode } } },
                    {
                        ...interaction,
                        options: {
                            ...interaction.options,
                            getString: getStringOption,
                        },
                    },
                );
                expect(changeRoomCode).toHaveBeenCalledWith({
                    guildId: GUILD_ID,
                    code: ROOM_CODE,
                    newCode: NEW_ROOM_CODE,
                });
            },
        },
        {
            name: "kick",
            run: async (interaction, getGuildConfig) => {
                const kickPlayerFromRoom = vi.fn<TLfgUseCases["kickPlayerFromRoom"]>().mockResolvedValue({
                    kind: ELfgResultKind.PLAYER_KICKED,
                    value: {
                        userId: PLAYER_ID,
                        targetId: PLAYER_ID,
                        room: { id: ROOM_ID, code: ROOM_CODE, ownerId: PLAYER_ID, playerIds: [] },
                        removalResult: { kind: ELfgPlayerRemovalKind.ROOM_DELETED },
                    },
                });
                await getRegisteredCommand({ route: ["lfg-manage", "kick"] })(
                    { useCases: { admin: { getGuildConfig }, lfg: { kickPlayerFromRoom } } },
                    {
                        ...interaction,
                        options: {
                            ...interaction.options,
                            getString: getStringOption,
                            getUser: getPlayerOption,
                        },
                    },
                );
                expect(kickPlayerFromRoom).toHaveBeenCalledWith({
                    guildId: GUILD_ID,
                    code: ROOM_CODE,
                    target: { id: PLAYER_ID },
                });
            },
        },
        {
            name: "transfer",
            run: async (interaction, getGuildConfig) => {
                const transferRoomToPlayer = vi.fn<TLfgUseCases["transferRoomToPlayer"]>().mockResolvedValue({
                    kind: ELfgResultKind.OWNERSHIP_TRANSFERRED,
                    value: {
                        userId: PLAYER_ID,
                        targetId: PLAYER_ID,
                        room: { id: ROOM_ID, code: ROOM_CODE, ownerId: PLAYER_ID, playerIds: [PLAYER_ID] },
                    },
                });
                await getRegisteredCommand({ route: ["lfg-manage", "transfer"] })(
                    { useCases: { admin: { getGuildConfig }, lfg: { transferRoomToPlayer } } },
                    {
                        ...interaction,
                        options: {
                            ...interaction.options,
                            getString: getStringOption,
                            getUser: getPlayerOption,
                        },
                    },
                );
                expect(transferRoomToPlayer).toHaveBeenCalledWith({
                    guildId: GUILD_ID,
                    code: ROOM_CODE,
                    target: { id: PLAYER_ID },
                });
            },
        },
        {
            name: "disband",
            run: async (interaction, getGuildConfig) => {
                const disbandRoom = vi.fn<TLfgUseCases["disbandRoom"]>().mockResolvedValue({
                    kind: ELfgResultKind.ROOM_DISBANDED,
                    value: { userId: PLAYER_ID, code: ROOM_CODE },
                });
                await getRegisteredCommand({ route: ["lfg-manage", "disband"] })(
                    { useCases: { admin: { getGuildConfig }, lfg: { disbandRoom } } },
                    {
                        ...interaction,
                        options: {
                            ...interaction.options,
                            getString: getStringOption,
                        },
                    },
                );
                expect(disbandRoom).toHaveBeenCalledWith({ guildId: GUILD_ID, code: ROOM_CODE });
            },
        },
    ] satisfies {
        name: string;
        run: (
            interaction: ReturnType<typeof getResponseFixture>["interaction"],
            getGuildConfig: TAdminUseCases["getGuildConfig"],
        ) => Promise<void>;
    }[])("handles $name", async (arg) => {
        const { interaction } = getResponseFixture();
        await arg.run(interaction, getGuildConfigMock());
        expect(interaction.reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                embeds: [
                    expect.objectContaining({
                        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
                        description: expect.stringContaining(userMention(ADMIN_ID)),
                    }),
                ],
            }),
        );
    });

    test("sends a public copy to the configured LFG channel", async () => {
        const getGuildConfig = getGuildConfigMock(PUBLIC_CHANNEL_ID);
        const createRoom = vi.fn<TLfgUseCases["createRoom"]>().mockResolvedValue({
            kind: ELfgResultKind.ROOM_CREATED,
            value: {
                userId: PLAYER_ID,
                room: { id: ROOM_ID, code: ROOM_CODE, ownerId: PLAYER_ID, playerIds: [PLAYER_ID] },
            },
        });
        const send = vi.fn().mockResolvedValue({});
        const { channelFetch, interaction } = getResponseFixture({ send });

        await getRegisteredCommand({ route: ["lfg-manage", "create"] })(
            { useCases: { admin: { getGuildConfig }, lfg: { createRoom } } },
            {
                ...interaction,
                options: {
                    ...interaction.options,
                    getString: getStringOption,
                    getUser: getPlayerOption,
                },
            },
        );

        expect(interaction.reply).toHaveBeenCalledWith(expect.objectContaining({ flags: [MessageFlags.Ephemeral] }));
        expect(channelFetch).toHaveBeenCalledWith(PUBLIC_CHANNEL_ID);
        expect(send.mock.calls[0]?.[0]).toMatchObject({
            flags: [MessageFlags.IsComponentsV2],
            components: [
                {
                    components: [{ accessory: { custom_id: formatJoinButtonId(ROOM_ID) } }],
                },
            ],
        });
    });

    test("does not publish negative results", async () => {
        const getGuildConfig = getGuildConfigMock(PUBLIC_CHANNEL_ID);
        const disbandRoom = vi
            .fn<TLfgUseCases["disbandRoom"]>()
            .mockResolvedValue({ kind: ELfgResultKind.ROOM_NOT_FOUND, value: { code: ROOM_CODE } });
        const { channelFetch, interaction } = getResponseFixture();

        await getRegisteredCommand({ route: ["lfg-manage", "disband"] })(
            { useCases: { admin: { getGuildConfig }, lfg: { disbandRoom } } },
            {
                ...interaction,
                options: {
                    ...interaction.options,
                    getString: getStringOption,
                },
            },
        );

        expect(interaction.reply).toHaveBeenCalledWith(expect.objectContaining({ flags: [MessageFlags.Ephemeral] }));
        expect(channelFetch).not.toHaveBeenCalled();
    });
});
