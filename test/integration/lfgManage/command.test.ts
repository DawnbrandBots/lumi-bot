import {
    ChannelType,
    MessageFlags,
    userMention,
    type ChatInputCommandInteraction,
    type InteractionResponse,
} from "discord.js";
import { describe, expect, test, vi } from "vitest";
import { EAdminResultKind } from "../../../src/application/admin/types.ts";
import type { TAdminUseCases } from "../../../src/application/admin/useCases.types.ts";
import type { TLfgUseCases } from "../../../src/application/lfg/useCases.types.ts";
import { ELfgResultKind } from "../../../src/application/lfg/types.ts";
import { lfgManageCommandCommandRegistrationData } from "../../../src/presentation/discord/commandRegistrationData/lfgManage.ts";
import { COMMANDS } from "../../../src/composition/presentation/commands.ts";
import { ELfgPlayerRemovalKind } from "../../../src/domain/lfg/models/playerRemoval.types.ts";
import {
    formatJoinButtonId,
    LFG_CODE_OPTION_NAME,
    LFG_NEW_CODE_OPTION_NAME,
    LFG_PLAYER_OPTION_NAME,
} from "../../../src/presentation/discord/commands/lfg/constants.ts";
import {
    LFG_MANAGE_FIRST_PLAYER_OPTION_NAME,
    LFG_MANAGE_KICK_SUBCOMMAND_NAME,
    LFG_MANAGE_SECOND_PLAYER_OPTION_NAME,
} from "../../../src/presentation/discord/commands/lfgManage/constants.ts";

const GUILD_ID = "guild-1";
const ADMIN_ID = "admin";
const PLAYER_ID = "player";
const OTHER_PLAYER_ID = "other-player";
const PLAYER_IDS_BY_OPTION: Readonly<Record<string, string | undefined>> = {
    [LFG_PLAYER_OPTION_NAME]: PLAYER_ID,
    [LFG_MANAGE_FIRST_PLAYER_OPTION_NAME]: PLAYER_ID,
    [LFG_MANAGE_SECOND_PLAYER_OPTION_NAME]: OTHER_PLAYER_ID,
};
const ROOM_CODE = "room";
const ROOM_ID = "room-id";
const NEW_ROOM_CODE = "new-room";
const PUBLIC_CHANNEL_ID = "public-channel";
const OTHER_CHANNEL_ID = "other-channel";
const REPLY = {} as InteractionResponse<boolean>;

function getInteractionFixture({
    channelId = OTHER_CHANNEL_ID,
    guildId = GUILD_ID,
    send = vi.fn().mockResolvedValue({}),
}: {
    readonly channelId?: string;
    readonly guildId?: string | null;
    readonly send?: ReturnType<typeof vi.fn>;
} = {}) {
    const channelFetch = vi.fn().mockResolvedValue({ type: ChannelType.GuildText, send });
    const reply = vi.fn().mockResolvedValue(REPLY);
    const interaction = {
        guildId,
        inGuild: vi.fn().mockReturnValue(guildId !== null),
        channelId,
        user: { id: ADMIN_ID },
        guild: {
            channels: {
                fetch: channelFetch,
            },
        },
        options: {
            getBoolean: vi.fn().mockReturnValue(false),
            getString: vi.fn((name: string) =>
                name === LFG_CODE_OPTION_NAME ? ROOM_CODE : name === LFG_NEW_CODE_OPTION_NAME ? NEW_ROOM_CODE : null,
            ),
            getUser: vi.fn((name: string) => {
                const id = PLAYER_IDS_BY_OPTION[name];
                return id ? { id } : null;
            }),
        },
        reply,
    } as unknown as ChatInputCommandInteraction;

    return { channelFetch, interaction, reply, send };
}

function getGuildConfigMock(channel: string | null = null) {
    return vi.fn<TAdminUseCases["getGuildConfig"]>().mockResolvedValue({
        kind: EAdminResultKind.LFG_GET_CONFIG,
        value: channel ? { lfgChannel: channel, lfgRoles: [], lfgRolePingCooldownMinutes: null } : null,
    });
}

describe("lfg-manage command", () => {
    test("registers kick with only a player option", () => {
        const kick = lfgManageCommandCommandRegistrationData.options.find(
            (option) => option.name === LFG_MANAGE_KICK_SUBCOMMAND_NAME,
        );
        expect(kick?.options.map((option) => option.name)).toEqual([LFG_PLAYER_OPTION_NAME]);
    });

    test("reports when the player selected for kick has no room", async () => {
        const kickPlayerFromRoom = vi.fn<TLfgUseCases["kickPlayerFromRoom"]>().mockResolvedValue({
            kind: ELfgResultKind.TARGET_USER_NOT_IN_ANY_ROOM,
            value: { targetId: PLAYER_ID },
        });
        const { interaction, reply } = getInteractionFixture();

        await COMMANDS["lfg-manage"].kick(
            { useCases: { admin: { getGuildConfig: getGuildConfigMock() }, lfg: { kickPlayerFromRoom } } },
            interaction,
        );

        expect(interaction.options.getString).not.toHaveBeenCalledWith(LFG_CODE_OPTION_NAME, true);
        expect(reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                embeds: [expect.objectContaining({ description: `${userMention(PLAYER_ID)} is not in a room.` })],
            }),
        );
    });

    test("does not ping when the LFG channel is not configured", async () => {
        const getGuildConfig = getGuildConfigMock(null);
        const pingRoom = vi.fn<TLfgUseCases["pingRoom"]>().mockResolvedValue({
            kind: ELfgResultKind.ROOM_PINGED,
            value: { room: { id: ROOM_ID, code: ROOM_CODE, ownerId: "owner", playerIds: ["owner"] } },
        });
        const { interaction, reply, send } = getInteractionFixture();
        await COMMANDS["lfg-manage"]["ping-room"](
            { useCases: { admin: { getGuildConfig }, lfg: { pingRoom } } },
            interaction,
        );
        expect(reply).toHaveBeenCalledWith(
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
        const { interaction, reply, send } = getInteractionFixture({ channelId });
        await COMMANDS["lfg-manage"]["ping-room"](
            { useCases: { admin: { getGuildConfig }, lfg: { pingRoom } } },
            interaction,
        );
        const destination = channelId === PUBLIC_CHANNEL_ID ? reply : send;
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
        const { interaction, reply } = getInteractionFixture({ guildId: null });

        await COMMANDS["lfg-manage"]["create"](
            { useCases: { admin: { getGuildConfig }, lfg: { createRoom } } },
            interaction,
        );

        expect(reply).toHaveBeenCalledWith(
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
                await COMMANDS["lfg-manage"]["create"](
                    { useCases: { admin: { getGuildConfig }, lfg: { createRoom } } },
                    interaction,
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
                await COMMANDS["lfg-manage"]["move"](
                    { useCases: { admin: { getGuildConfig }, lfg: { movePlayerToRoomByCode } } },
                    interaction,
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
                await COMMANDS["lfg-manage"]["change-code"](
                    { useCases: { admin: { getGuildConfig }, lfg: { changeRoomCode } } },
                    interaction,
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
                await COMMANDS["lfg-manage"]["kick"](
                    { useCases: { admin: { getGuildConfig }, lfg: { kickPlayerFromRoom } } },
                    interaction,
                );
                expect(kickPlayerFromRoom).toHaveBeenCalledWith({
                    guildId: GUILD_ID,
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
                await COMMANDS["lfg-manage"]["transfer"](
                    { useCases: { admin: { getGuildConfig }, lfg: { transferRoomToPlayer } } },
                    interaction,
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
                await COMMANDS["lfg-manage"]["disband"](
                    { useCases: { admin: { getGuildConfig }, lfg: { disbandRoom } } },
                    interaction,
                );
                expect(disbandRoom).toHaveBeenCalledWith({ guildId: GUILD_ID, code: ROOM_CODE });
            },
        },
    ] satisfies {
        name: string;
        run: (
            interaction: ChatInputCommandInteraction,
            getGuildConfig: TAdminUseCases["getGuildConfig"],
        ) => Promise<void>;
    }[])("handles $name", async ({ run }) => {
        const { interaction, reply } = getInteractionFixture();
        await run(interaction, getGuildConfigMock());
        expect(reply).toHaveBeenCalledWith(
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

    test.each([
        {
            firstRoomCode: "first",
            secondRoomCode: "second",
            ownershipTransfers: [],
            expected: `<@${ADMIN_ID}> swapped <@${PLAYER_ID}> and <@${OTHER_PLAYER_ID}>:\n- <@${PLAYER_ID}> was moved to \`second\`.\n- <@${OTHER_PLAYER_ID}> was moved to \`first\`.`,
        },
        {
            firstRoomCode: "first",
            secondRoomCode: "second",
            ownershipTransfers: [
                { roomCode: "first", newOwnerId: OTHER_PLAYER_ID },
                { roomCode: "second", newOwnerId: PLAYER_ID },
            ],
            expected: `<@${ADMIN_ID}> swapped <@${PLAYER_ID}> and <@${OTHER_PLAYER_ID}>:\n- <@${PLAYER_ID}> was moved to \`second\`.\n- <@${OTHER_PLAYER_ID}> was moved to \`first\`.\n\nOwnership transfers:\n- <@${OTHER_PLAYER_ID}> now owns \`first\`.\n- <@${PLAYER_ID}> now owns \`second\`.`,
        },
        {
            firstRoomCode: "first",
            secondRoomCode: "second",
            ownershipTransfers: [{ roomCode: "first", newOwnerId: "existing-player" }],
            expected: `<@${ADMIN_ID}> swapped <@${PLAYER_ID}> and <@${OTHER_PLAYER_ID}>:\n- <@${PLAYER_ID}> was moved to \`second\`.\n- <@${OTHER_PLAYER_ID}> was moved to \`first\`.\n\nOwnership transfers:\n- <@existing-player> now owns \`first\`.`,
        },
        {
            firstRoomCode: "first",
            secondRoomCode: undefined,
            ownershipTransfers: [{ roomCode: "first", newOwnerId: OTHER_PLAYER_ID }],
            expected: `<@${ADMIN_ID}> swapped <@${PLAYER_ID}> and <@${OTHER_PLAYER_ID}>:\n- <@${PLAYER_ID}> was removed from \`first\`.\n- <@${OTHER_PLAYER_ID}> was moved to \`first\`.\n\nOwnership transfers:\n- <@${OTHER_PLAYER_ID}> now owns \`first\`.`,
        },
        {
            firstRoomCode: undefined,
            secondRoomCode: "second",
            ownershipTransfers: [{ roomCode: "second", newOwnerId: PLAYER_ID }],
            expected: `<@${ADMIN_ID}> swapped <@${PLAYER_ID}> and <@${OTHER_PLAYER_ID}>:\n- <@${PLAYER_ID}> was moved to \`second\`.\n- <@${OTHER_PLAYER_ID}> was removed from \`second\`.\n\nOwnership transfers:\n- <@${PLAYER_ID}> now owns \`second\`.`,
        },
    ])("formats the swap result", async ({ expected, ...swapResult }) => {
        const swapPlayers = vi.fn<TLfgUseCases["swapPlayers"]>().mockResolvedValue({
            kind: ELfgResultKind.PLAYERS_SWAPPED,
            value: { firstUserId: PLAYER_ID, secondUserId: OTHER_PLAYER_ID, ...swapResult },
        });
        const { interaction, reply } = getInteractionFixture();

        await COMMANDS["lfg-manage"].swap(
            { useCases: { admin: { getGuildConfig: getGuildConfigMock() }, lfg: { swapPlayers } } },
            interaction,
        );

        expect(swapPlayers).toHaveBeenCalledExactlyOnceWith({
            guildId: GUILD_ID,
            firstUser: { id: PLAYER_ID },
            secondUser: { id: OTHER_PLAYER_ID },
        });
        expect(reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                embeds: [expect.objectContaining({ description: expected })],
            }),
        );
    });

    test.each([
        {
            kind: ELfgResultKind.ATTEMPTED_TO_SWAP_THE_SAME_PLAYER,
            expected: "Choose two different players.",
        },
        {
            kind: ELfgResultKind.CANNOT_SWAP_TWO_PLAYERS_NOT_IN_A_ROOM,
            expected: "Neither player is in a room.",
        },
        {
            kind: ELfgResultKind.CANNOT_SWAP_PLAYERS_IN_SAME_ROOM,
            expected: "Both players are already in the same room.",
        },
    ] as const)("returns the $kind rejection message", async ({ kind, expected }) => {
        const swapPlayers = vi.fn<TLfgUseCases["swapPlayers"]>().mockResolvedValue({ kind });
        const { interaction, reply } = getInteractionFixture();

        await COMMANDS["lfg-manage"].swap(
            { useCases: { admin: { getGuildConfig: getGuildConfigMock() }, lfg: { swapPlayers } } },
            interaction,
        );

        expect(reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                embeds: [expect.objectContaining({ description: expected })],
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
        const { channelFetch, interaction, reply } = getInteractionFixture({ send });

        await COMMANDS["lfg-manage"]["create"](
            { useCases: { admin: { getGuildConfig }, lfg: { createRoom } } },
            interaction,
        );

        expect(reply).toHaveBeenCalledWith(expect.objectContaining({ flags: [MessageFlags.Ephemeral] }));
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
        const { channelFetch, interaction, reply } = getInteractionFixture();

        await COMMANDS["lfg-manage"]["disband"](
            { useCases: { admin: { getGuildConfig }, lfg: { disbandRoom } } },
            interaction,
        );

        expect(reply).toHaveBeenCalledWith(expect.objectContaining({ flags: [MessageFlags.Ephemeral] }));
        expect(channelFetch).not.toHaveBeenCalled();
    });
});
