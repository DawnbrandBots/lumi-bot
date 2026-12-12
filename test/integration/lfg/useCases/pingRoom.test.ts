import { EUseCaseResultKind } from "../../../../src/application/useCaseResultKinds.ts";
import { describe, expect, test } from "vitest";
import { GUILD_ID, OTHER_GUILD_ID, OWNER, PLAYER_1, PLAYER_2, useLfgUseCases } from "./shared.ts";

describe("room pings", () => {
    const lfg = useLfgUseCases();

    test("rejects both room pings when the LFG channel is unset", async () => {
        expect(await lfg.useCases.pingCurrentRoom({ guildId: GUILD_ID, user: OWNER })).toEqual({
            kind: EUseCaseResultKind.LFG_CHANNEL_NOT_SET,
        });
        expect(await lfg.useCases.pingRoom({ guildId: GUILD_ID, code: "missing" })).toEqual({
            kind: EUseCaseResultKind.LFG_CHANNEL_NOT_SET,
        });
    });

    test.each(["owner", "member", "managed"] as const)(
        "returns all players without changing the %s room",
        async (mode) => {
            await lfg.setLfgChannel({ guildId: GUILD_ID, channelId: "lfg-channel" });
            await lfg.useCases.createRoom({ guildId: GUILD_ID, owner: OWNER, code: "room" });
            await lfg.useCases.movePlayerToRoomByCode({ guildId: GUILD_ID, user: PLAYER_1, code: "room" });
            const before = await lfg.getRooms(GUILD_ID);

            const result =
                mode !== "managed"
                    ? await lfg.useCases.pingCurrentRoom({
                          guildId: GUILD_ID,
                          user: mode === "owner" ? OWNER : PLAYER_1,
                      })
                    : await lfg.useCases.pingRoom({ guildId: GUILD_ID, code: "room" });

            expect(result).toEqual({
                kind: EUseCaseResultKind.LFG_ROOM_PINGED,
                value: {
                    room: {
                        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
                        id: expect.any(String),
                        code: "room",
                        ownerId: OWNER.id,
                        playerIds: [OWNER.id, PLAYER_1.id],
                    },
                },
            });
            expect(await lfg.getRooms(GUILD_ID)).toEqual(before);
        },
    );

    test.each([GUILD_ID, OTHER_GUILD_ID])("rejects callers without a room in %s", async (guildId) => {
        await lfg.setLfgChannel({ guildId, channelId: "lfg-channel" });
        await lfg.useCases.createRoom({ guildId: GUILD_ID, owner: OWNER, code: "room" });
        await lfg.useCases.movePlayerToRoomByCode({ guildId: GUILD_ID, user: PLAYER_1, code: "room" });
        const user = guildId === GUILD_ID ? PLAYER_2 : PLAYER_1;
        expect(await lfg.useCases.pingCurrentRoom({ guildId, user })).toEqual({
            kind: EUseCaseResultKind.LFG_NOT_IN_A_ROOM,
        });
    });

    test.each([GUILD_ID, OTHER_GUILD_ID])("does not find a missing room in %s", async (guildId) => {
        await lfg.setLfgChannel({ guildId, channelId: "lfg-channel" });
        await lfg.useCases.createRoom({ guildId: GUILD_ID, owner: OWNER, code: "room" });
        const code = guildId === GUILD_ID ? "missing" : "room";
        expect(await lfg.useCases.pingRoom({ guildId, code })).toEqual({
            kind: EUseCaseResultKind.LFG_ROOM_NOT_FOUND,
            value: { code },
        });
    });
});
