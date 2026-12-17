import { MessageFlags } from "discord.js";
import { describe, expect, test, vi } from "vitest";
import type { TLfgUseCases } from "../../../../src/application/lfg/useCases.types.ts";
import { ELfgResultKind } from "../../../../src/application/lfg/types.ts";
import { COMMAND_HANDLERS } from "../../../../src/composition/presentation/commands/handlers.ts";
import withPartialCommandDependencies from "../../commands/withPartialCommandDependencies.ts";
import { ECommandKind } from "../../../../src/composition/presentation/commands/kinds.ts";
import {
    GUILD_ID,
    ADMIN_ID,
    PLAYER_ID,
    OTHER_PLAYER_ID,
    getInteractionFixture,
    getGuildConfigMock,
} from "./fixtures.ts";

const runCommand = withPartialCommandDependencies(COMMAND_HANDLERS[ECommandKind.LFG_MANAGE_SWAP]);

describe("/lfg-manage swap", () => {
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

        await runCommand(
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

        await runCommand(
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
});
