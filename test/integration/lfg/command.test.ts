import { createLfgHelpMessageBase } from "../../../src/presentation/discord/mappers/lfg.ts";
import type { ChatInputCommandInteraction, InteractionResponse } from "discord.js";
import {
    ApplicationCommandOptionType,
    channelMention,
    ChannelType,
    MessageFlags,
    roleMention,
    userMention,
} from "discord.js";
import { describe, expect, test, vi } from "vitest";
import type { TAdminRepository } from "../../../src/application/admin/repositories.types.ts";
import { EAdminResultKind } from "../../../src/application/admin/types.ts";
import type { TDiscord } from "../../../src/application/discord/types.ts";
import { ELfgResultKind } from "../../../src/application/lfg/types.ts";
import pingRole from "../../../src/application/lfg/useCases/pingRole.ts";
import { ESearchResultKind } from "../../../src/application/search/types.ts";
import type { TApplicationUseCases } from "../../../src/application/useCases.types.ts";
import composeDiscord from "../../../src/composition/infrastructure/composeDiscord.ts";
import { COMMANDS } from "../../../src/composition/presentation/commands.ts";
import getCommandRunHandler from "../../../src/composition/presentation/getCommandRunHandler.ts";
import {
    LFG_CANNOT_PING_EVERYONE_DESCRIPTION,
    LFG_CHANGE_CODE_SUBCOMMAND_NAME,
    LFG_CODE_OPTION_NAME,
    LFG_PLAYER_OPTION_NAME,
    LFG_COMMAND_NAME,
    LFG_CREATE_SUBCOMMAND_NAME,
    LFG_NO_CHANNEL_TO_PING_DESCRIPTION,
    LFG_PING_SUBCOMMAND_NAME,
    LFG_ROLE_NOT_CONFIGURED_DESCRIPTION,
    LFG_ROLE_OPTION_NAME,
    LFG_ROLE_TO_PING_DELETED_DESCRIPTION,
} from "../../../src/presentation/discord/commands/lfg/constants.ts";
import type { TLfgPresentationResult } from "../../../src/presentation/discord/commands/types/lfg.types.ts";
import { handleCommandInteraction } from "../../../src/presentation/discord/eventHandlers/interactions/command.ts";
import { UNUSED_DISCORD } from "../../utils/discord.ts";

const GUILD_ID = "guild-1";
const USER_ID = "user-1";
const ROOM_CODE = "room";
const ROOM_ID = "room-id";
const PUBLIC_CHANNEL_ID = "public-channel";
const OTHER_CHANNEL_ID = "other-channel";
const ROLE_ID = "role-1";
const ROLE_NAME = "Raid";
const REPLY = {} as InteractionResponse<boolean>;
const ANY_DATE: unknown = expect.any(Date);
const POSITIVE_RESULT = {
    kind: ELfgResultKind.ROOM_CREATED,
    value: {
        userId: USER_ID,
        room: { id: ROOM_ID, code: ROOM_CODE, ownerId: USER_ID, playerIds: [USER_ID] },
    },
} satisfies TLfgPresentationResult;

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

function getLfgUseCaseMocks(result: TLfgPresentationResult) {
    return {
        changeRoomCode: vi.fn().mockResolvedValue(result),
        changeOwnedRoomCode: vi.fn().mockResolvedValue(result),
        createRoom: vi.fn().mockResolvedValue(result),
        disbandRoom: vi.fn().mockResolvedValue(result),
        disbandOwnedRoom: vi.fn().mockResolvedValue(result),
        getLfgStatus: vi.fn().mockResolvedValue(result),
        pingCurrentRoom: vi.fn().mockResolvedValue(result),
        pingRoom: vi.fn().mockResolvedValue(result),
        getRoomList: vi.fn().mockResolvedValue(result),
        kickPlayerFromRoom: vi.fn().mockResolvedValue(result),
        kickPlayerFromOwnedRoom: vi.fn().mockResolvedValue(result),
        leaveRoom: vi.fn().mockResolvedValue(result),
        movePlayerToRoomByCode: vi.fn().mockResolvedValue(result),
        movePlayerToRoomById: vi.fn().mockResolvedValue(result),
        transferRoomToPlayer: vi.fn().mockResolvedValue(result),
        transferOwnedRoomToPlayer: vi.fn().mockResolvedValue(result),
        swapPlayers: vi.fn().mockResolvedValue(result),
    };
}

type LfgUseCasesMock = ReturnType<typeof getLfgUseCaseMocks>;

function getInteractionFixture({
    channelId,
    send = vi.fn().mockResolvedValue({}),
    subcommand = LFG_CREATE_SUBCOMMAND_NAME,
    roleExists = true,
    channelExists = true,
    roleId = ROLE_ID,
    showResponse = false,
}: {
    readonly channelId: string;
    readonly send?: ReturnType<typeof vi.fn>;
    readonly subcommand?: string;
    readonly roleExists?: boolean;
    readonly channelExists?: boolean;
    readonly roleId?: string;
    readonly showResponse?: boolean;
}) {
    const channelFetch = vi.fn(() =>
        Promise.resolve(channelExists ? { type: ChannelType.GuildText, guildId: GUILD_ID, send } : null),
    );
    const roleFetch = vi.fn(() => Promise.resolve(roleExists ? { id: roleId, name: ROLE_NAME } : null));
    const discord = composeDiscord({
        channels: { fetch: channelFetch },
        guilds: { fetch: () => Promise.resolve({ roles: { fetch: roleFetch } }) },
    } as unknown as Parameters<typeof composeDiscord>[0]);
    const reply = vi.fn().mockResolvedValue(REPLY);
    const interaction = {
        isChatInputCommand: () => true,
        commandName: LFG_COMMAND_NAME,
        guildId: GUILD_ID,
        inGuild: vi.fn().mockReturnValue(true),
        channelId,
        user: { id: USER_ID },
        guild: {
            channels: {
                fetch: channelFetch,
            },
            roles: {
                fetch: roleFetch,
            },
        },
        options: {
            get: (name: string) => {
                const options: Readonly<Record<string, { type: ApplicationCommandOptionType }>> = {
                    [LFG_CODE_OPTION_NAME]: { type: ApplicationCommandOptionType.String },
                    [LFG_ROLE_OPTION_NAME]: { type: ApplicationCommandOptionType.Role },
                    [LFG_PLAYER_OPTION_NAME]: { type: ApplicationCommandOptionType.User },
                    ["show_response"]: { type: ApplicationCommandOptionType.Boolean },
                };
                return options[name] ?? null;
            },
            getSubcommandGroup: vi.fn().mockReturnValue(null),
            getSubcommand: vi.fn().mockReturnValue(subcommand),
            getString: vi.fn((name: string) => (name === LFG_CODE_OPTION_NAME ? ROOM_CODE : null)),
            getUser: vi.fn((name: string) => (name === LFG_PLAYER_OPTION_NAME ? { id: "target-player" } : null)),
            getRole: vi.fn((name: string) => (name === LFG_ROLE_OPTION_NAME ? { id: roleId } : null)),
            getBoolean: vi.fn().mockReturnValue(showResponse),
        },
        reply,
    } as unknown as ChatInputCommandInteraction;
    return { channelFetch, discord, interaction, reply, roleFetch, send };
}

function getCommand({
    result,
    channel,
    lfgUseCases = getLfgUseCaseMocks(result),
    lfgRole = null,
    lfgRoleLastPingedAt = null,
    lfgRolePingCooldownMinutes = undefined,
    setLfgRoleLastPingedAt = getSetLfgRoleLastPingedAtMock(),
    discord = UNUSED_DISCORD,
}: {
    readonly result: TLfgPresentationResult;
    readonly channel: string | null;
    readonly lfgUseCases?: LfgUseCasesMock;
    readonly lfgRole?: string | null;
    readonly lfgRoleLastPingedAt?: Date | null;
    readonly lfgRolePingCooldownMinutes?: number;
    readonly setLfgRoleLastPingedAt?: SetLfgRoleLastPingedAtMock;
    readonly discord?: TDiscord;
}): TApplicationUseCases {
    const guildConfig = channel
        ? { lfgChannel: channel, lfgRolePingCooldownMinutes: lfgRolePingCooldownMinutes ?? null, lfgRoles: [] }
        : null;
    const roleConfig = lfgRole ? { role: lfgRole, lastPingedAt: lfgRoleLastPingedAt?.toISOString() ?? null } : null;
    const getGuildConfig = vi.fn().mockResolvedValue({
        kind: EAdminResultKind.LFG_GET_CONFIG,
        value: guildConfig,
    });
    return {
        admin: {
            addLfgRole: vi.fn(),
            clearLfgChannel: vi.fn(),
            clearLfgRolePingCooldown: vi.fn(),
            getGuildConfig,
            removeLfgRole: vi.fn(),
            setLfgChannel: vi.fn(),
            setLfgRolePingCooldown: vi.fn(),
        },
        lfg: {
            ...lfgUseCases,
            pingRole: pingRole.bind(undefined, {
                repositories: {
                    admin: { getGuildConfig: () => guildConfig, getLfgRole: () => roleConfig, setLfgRoleLastPingedAt },
                },
                discord,
            }),
        },
        search: {
            resolveSearchInput: vi.fn(),
            suggestSearchResults: vi.fn().mockResolvedValue({ kind: ESearchResultKind.SUGGESTIONS, value: [] }),
        },
    };
}

async function runCommand(useCases: TApplicationUseCases, interaction: ChatInputCommandInteraction) {
    const command = getCommandRunHandler(COMMANDS)(interaction);
    if (!command) {
        throw new Error("No run handler found for test interaction.");
    }
    await handleCommandInteraction({ interaction, getCommandRunHandler: () => command, dependencies: { useCases } });
}

describe("lfg command", () => {
    test("renders the presentation-only help outcome", async () => {
        const fixture = getCommand({ result: POSITIVE_RESULT, channel: PUBLIC_CHANNEL_ID });
        const { interaction, reply, channelFetch } = getInteractionFixture({
            channelId: OTHER_CHANNEL_ID,
            subcommand: "help",
        });

        await runCommand(fixture, interaction);

        expect(reply).toHaveBeenCalledExactlyOnceWith({
            ...createLfgHelpMessageBase(),
            flags: [MessageFlags.Ephemeral],
        });
        expect(channelFetch).not.toHaveBeenCalled();
    });

    test("runs configured kick with the parsed player", async () => {
        const fixture = getCommand({ result: { kind: ELfgResultKind.NOT_ROOM_OWNER }, channel: PUBLIC_CHANNEL_ID });
        const { interaction, reply } = getInteractionFixture({ channelId: PUBLIC_CHANNEL_ID, subcommand: "kick" });

        await runCommand(fixture, interaction);

        expect(fixture.lfg.kickPlayerFromOwnedRoom).toHaveBeenCalledExactlyOnceWith({
            guildId: GUILD_ID,
            owner: { id: USER_ID },
            target: { id: "target-player" },
        });
        expect(reply).toHaveBeenCalledOnce();
    });

    test("does not ping when the LFG channel is not configured", async () => {
        const fixture = getCommand({
            channel: null,
            result: { kind: ELfgResultKind.LFG_CHANNEL_NOT_SET },
        });
        const { interaction, reply, send } = getInteractionFixture({
            channelId: OTHER_CHANNEL_ID,
            subcommand: "ping-room",
        });
        await runCommand(fixture, interaction);
        expect(reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                embeds: [expect.objectContaining({ description: "No LFG channel configured in this server." })],
            }),
        );
        expect(send).not.toHaveBeenCalled();
    });

    test.each([PUBLIC_CHANNEL_ID, OTHER_CHANNEL_ID])("pings room players from %s", async (channelId) => {
        const fixture = getCommand({
            channel: PUBLIC_CHANNEL_ID,
            result: {
                kind: ELfgResultKind.ROOM_PINGED,
                value: {
                    room: { id: ROOM_ID, code: ROOM_CODE, ownerId: USER_ID, playerIds: [USER_ID, "other-player"] },
                },
            },
        });
        const { interaction, reply, send } = getInteractionFixture({ channelId, subcommand: "ping-room" });
        await runCommand(fixture, interaction);
        expect(fixture.lfg.pingCurrentRoom).toHaveBeenCalledWith({
            guildId: GUILD_ID,
            user: { id: USER_ID },
        });
        const destination = channelId === PUBLIC_CHANNEL_ID ? reply : send;
        expect(destination).toHaveBeenCalledWith(
            expect.objectContaining({
                // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
                content: expect.stringContaining("<@other-player>"),
                allowedMentions: { parse: [], users: [USER_ID, "other-player"] },
            }),
        );
    });

    test("replies ephemerally when no channel is configured", async () => {
        const command = getCommand({ result: POSITIVE_RESULT, channel: null });
        const { channelFetch, interaction, reply } = getInteractionFixture({ channelId: OTHER_CHANNEL_ID });

        await runCommand(command, interaction);

        expect(reply).toHaveBeenCalledWith(expect.objectContaining({ flags: [MessageFlags.Ephemeral] }));
        expect(channelFetch).not.toHaveBeenCalled();
    });
    test("replies ephemerally and sends a public copy outside configured channel", async () => {
        const command = getCommand({ result: POSITIVE_RESULT, channel: PUBLIC_CHANNEL_ID });
        const send = vi.fn().mockResolvedValue({});
        const { channelFetch, interaction, reply } = getInteractionFixture({ channelId: OTHER_CHANNEL_ID, send });

        await runCommand(command, interaction);

        // TODO: we could just test the whole reply shape
        expect(reply).toHaveBeenCalledWith(expect.objectContaining({ flags: [MessageFlags.Ephemeral] }));
        expect(channelFetch).toHaveBeenCalledWith(PUBLIC_CHANNEL_ID);
        const publicMessage = send.mock.calls[0]?.[0] as { readonly flags?: unknown } | undefined;
        expect(publicMessage?.flags).toEqual([MessageFlags.IsComponentsV2]);
    });

    test("replies publicly in the configured channel", async () => {
        const command = getCommand({ result: POSITIVE_RESULT, channel: PUBLIC_CHANNEL_ID });
        const { channelFetch, interaction, reply } = getInteractionFixture({ channelId: PUBLIC_CHANNEL_ID });

        await runCommand(command, interaction);

        // TODO: we could just test the whole reply shape
        const publicReply = reply.mock.calls[0]?.[0] as { readonly flags?: unknown } | undefined;
        expect(publicReply?.flags).toEqual([MessageFlags.IsComponentsV2]);
        expect(channelFetch).not.toHaveBeenCalled();
    });

    test("replies publicly when requested", async () => {
        const command = getCommand({ result: POSITIVE_RESULT, channel: null });
        const { interaction, reply } = getInteractionFixture({
            channelId: OTHER_CHANNEL_ID,
            subcommand: "status",
            showResponse: true,
        });

        await runCommand(command, interaction);

        expect(reply).toHaveBeenCalledWith(expect.not.objectContaining({ flags: [MessageFlags.Ephemeral] }));
    });

    test("replies ephemerally to a non-positive result in the configured channel", async () => {
        const command = getCommand({
            result: { kind: ELfgResultKind.INVALID_ROOM_CODE },
            channel: PUBLIC_CHANNEL_ID,
        });
        const { interaction, reply } = getInteractionFixture({ channelId: PUBLIC_CHANNEL_ID });

        await runCommand(command, interaction);

        expect(reply).toHaveBeenCalledWith(expect.objectContaining({ flags: [MessageFlags.Ephemeral] }));
    });

    test("dispatches lfg change-code", async () => {
        const result = {
            kind: ELfgResultKind.ROOM_CODE_CHANGED,
            value: {
                oldCode: "old",
                newCode: ROOM_CODE,
            },
        } satisfies TLfgPresentationResult;
        const lfgUseCases = getLfgUseCaseMocks(result);
        const command = getCommand({ result, channel: null, lfgUseCases });
        const { interaction } = getInteractionFixture({
            channelId: OTHER_CHANNEL_ID,
            subcommand: LFG_CHANGE_CODE_SUBCOMMAND_NAME,
        });

        await runCommand(command, interaction);

        expect(lfgUseCases.changeOwnedRoomCode).toHaveBeenCalledWith({
            guildId: GUILD_ID,
            owner: { id: USER_ID },
            newCode: ROOM_CODE,
        });
    });

    test("does not mirror error responses", async () => {
        const command = getCommand({
            result: { kind: ELfgResultKind.INVALID_ROOM_CODE },
            channel: PUBLIC_CHANNEL_ID,
        });
        const { channelFetch, interaction, reply } = getInteractionFixture({ channelId: OTHER_CHANNEL_ID });

        await runCommand(command, interaction);

        expect(reply).toHaveBeenCalledWith(expect.objectContaining({ flags: [MessageFlags.Ephemeral] }));
        expect(channelFetch).not.toHaveBeenCalled();
    });

    test("does not mirror negative responses", async () => {
        const command = getCommand({
            result: { kind: ELfgResultKind.INVALID_ROOM_CODE },
            channel: PUBLIC_CHANNEL_ID,
        });
        const { channelFetch, interaction, reply } = getInteractionFixture({ channelId: OTHER_CHANNEL_ID });

        await runCommand(command, interaction);

        expect(reply).toHaveBeenCalledWith(expect.objectContaining({ flags: [MessageFlags.Ephemeral] }));
        expect(channelFetch).not.toHaveBeenCalled();
    });

    test("lfg ping replies ephemerally when no LFG channel is configured", async () => {
        const { discord, channelFetch, interaction, reply, roleFetch } = getInteractionFixture({
            channelId: OTHER_CHANNEL_ID,
            subcommand: LFG_PING_SUBCOMMAND_NAME,
        });
        const command = getCommand({ discord, result: POSITIVE_RESULT, channel: null });

        await runCommand(command, interaction);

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
            subcommand: LFG_PING_SUBCOMMAND_NAME,
            channelExists: false,
        });
        const command = getCommand({ discord, result: POSITIVE_RESULT, channel: PUBLIC_CHANNEL_ID, lfgRole: ROLE_ID });

        await runCommand(command, interaction);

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
            subcommand: LFG_PING_SUBCOMMAND_NAME,
        });
        const command = getCommand({ discord, result: POSITIVE_RESULT, channel: PUBLIC_CHANNEL_ID });

        await runCommand(command, interaction);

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
            subcommand: LFG_PING_SUBCOMMAND_NAME,
            roleId: GUILD_ID,
        });
        const command = getCommand({
            discord,
            result: POSITIVE_RESULT,
            channel: PUBLIC_CHANNEL_ID,
            lfgRole: GUILD_ID,
            setLfgRoleLastPingedAt,
        });

        await runCommand(command, interaction);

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
            subcommand: LFG_PING_SUBCOMMAND_NAME,
            roleExists: false,
        });
        const command = getCommand({
            discord,
            result: POSITIVE_RESULT,
            channel: PUBLIC_CHANNEL_ID,
            lfgRole: ROLE_ID,
            setLfgRoleLastPingedAt,
        });

        await runCommand(command, interaction);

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
            subcommand: LFG_PING_SUBCOMMAND_NAME,
        });
        const command = getCommand({
            discord,
            result: POSITIVE_RESULT,
            channel: PUBLIC_CHANNEL_ID,
            lfgRole: ROLE_ID,
            lfgRoleLastPingedAt: new Date(),
            lfgRolePingCooldownMinutes: 30,
            setLfgRoleLastPingedAt,
        });

        await runCommand(command, interaction);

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
            subcommand: LFG_PING_SUBCOMMAND_NAME,
        });
        const command = getCommand({
            discord,
            result: POSITIVE_RESULT,
            channel: PUBLIC_CHANNEL_ID,
            lfgRole: ROLE_ID,
            lfgRoleLastPingedAt: new Date(Date.now() - 31 * 60 * 1000),
            lfgRolePingCooldownMinutes: 45,
            setLfgRoleLastPingedAt,
        });

        await runCommand(command, interaction);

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
            subcommand: LFG_PING_SUBCOMMAND_NAME,
            send,
        });
        const command = getCommand({
            discord,
            result: POSITIVE_RESULT,
            channel: PUBLIC_CHANNEL_ID,
            lfgRole: ROLE_ID,
            lfgRoleLastPingedAt: new Date(Date.now() - 31 * 60 * 1000),
            lfgRolePingCooldownMinutes: 0,
            setLfgRoleLastPingedAt,
        });

        await runCommand(command, interaction);

        expect(send).toHaveBeenCalled();
        expect(setLfgRoleLastPingedAt).toHaveBeenCalledWith({
            guildId: GUILD_ID,
            roleId: ROLE_ID,
            date: ANY_DATE,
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
            subcommand: LFG_PING_SUBCOMMAND_NAME,
            send,
        });
        const command = getCommand({
            discord,
            result: POSITIVE_RESULT,
            channel: PUBLIC_CHANNEL_ID,
            lfgRole: ROLE_ID,
            lfgRoleLastPingedAt: new Date(Date.now() - 31 * 60 * 1000),
            setLfgRoleLastPingedAt,
        });

        await runCommand(command, interaction);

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
            date: ANY_DATE,
        });
        expect(setLfgRoleLastPingedAt).toHaveBeenCalledBefore(send);
    });

    test("lfg ping replies publicly in the LFG channel and records the timestamp", async () => {
        const setLfgRoleLastPingedAt = getSetLfgRoleLastPingedAtMock().mockResolvedValue(undefined);
        const { discord, channelFetch, interaction, reply, send } = getInteractionFixture({
            channelId: PUBLIC_CHANNEL_ID,
            subcommand: LFG_PING_SUBCOMMAND_NAME,
        });
        const command = getCommand({
            discord,
            result: POSITIVE_RESULT,
            channel: PUBLIC_CHANNEL_ID,
            lfgRole: ROLE_ID,
            lfgRoleLastPingedAt: new Date(Date.now() - 31 * 60 * 1000),
            setLfgRoleLastPingedAt,
        });

        await runCommand(command, interaction);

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
            date: ANY_DATE,
        });
    });
});
