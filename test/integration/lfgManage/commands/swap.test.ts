import { describe, expect, test, vi } from "vitest";
import type { TLfgUseCases } from "../../../../src/application/lfg/useCases.types.ts";
import { ELfgResultKind } from "../../../../src/application/lfg/types.ts";
import { COMMANDS } from "../../../../src/composition/presentation/commands.ts";
import { GUILD_ID, PLAYER_ID, OTHER_PLAYER_ID, getInteractionFixture, getGuildConfigMock } from "./fixtures.ts";

describe("/lfg-manage swap", () => {
    test.each([
        {
            firstRoomCode: "first",
            secondRoomCode: "second",
            ownershipTransfers: [],
        },
        {
            firstRoomCode: "first",
            secondRoomCode: "second",
            ownershipTransfers: [
                { roomCode: "first", newOwnerId: OTHER_PLAYER_ID },
                { roomCode: "second", newOwnerId: PLAYER_ID },
            ],
        },
        {
            firstRoomCode: "first",
            secondRoomCode: "second",
            ownershipTransfers: [{ roomCode: "first", newOwnerId: "existing-player" }],
        },
        {
            firstRoomCode: "first",
            secondRoomCode: undefined,
            ownershipTransfers: [{ roomCode: "first", newOwnerId: OTHER_PLAYER_ID }],
        },
        {
            firstRoomCode: undefined,
            secondRoomCode: "second",
            ownershipTransfers: [{ roomCode: "second", newOwnerId: PLAYER_ID }],
        },
    ])("formats the swap result", async (swapResult) => {
        const swapPlayers = vi.fn<TLfgUseCases["swapPlayers"]>().mockResolvedValue({
            kind: ELfgResultKind.PLAYERS_SWAPPED,
            value: { firstUserId: PLAYER_ID, secondUserId: OTHER_PLAYER_ID, ...swapResult },
        });
        const { interaction } = getInteractionFixture();

        const replies = await COMMANDS["lfg-manage"].swap(
            { useCases: { admin: { getGuildConfig: getGuildConfigMock() }, lfg: { swapPlayers } } },
            interaction,
        );

        expect(swapPlayers).toHaveBeenCalledExactlyOnceWith({
            guildId: GUILD_ID,
            firstUser: { id: PLAYER_ID },
            secondUser: { id: OTHER_PLAYER_ID },
        });
        expect(replies).toMatchSnapshot();
    });

    test.each([
        {
            kind: ELfgResultKind.ATTEMPTED_TO_SWAP_THE_SAME_PLAYER,
        },
        {
            kind: ELfgResultKind.CANNOT_SWAP_TWO_PLAYERS_NOT_IN_A_ROOM,
        },
        {
            kind: ELfgResultKind.CANNOT_SWAP_PLAYERS_IN_SAME_ROOM,
        },
    ] as const)("returns the $kind rejection message", async ({ kind }) => {
        const swapPlayers = vi.fn<TLfgUseCases["swapPlayers"]>().mockResolvedValue({ kind });
        const { interaction } = getInteractionFixture();

        const replies = await COMMANDS["lfg-manage"].swap(
            { useCases: { admin: { getGuildConfig: getGuildConfigMock() }, lfg: { swapPlayers } } },
            interaction,
        );

        expect(replies).toMatchSnapshot();
    });
});
