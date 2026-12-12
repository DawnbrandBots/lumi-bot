import { EUseCaseResultKind } from "../../../../src/application/useCaseResultKinds.ts";
import { describe, expect, test } from "vitest";
import { disbandRoom } from "../../../../src/application/lfg/useCases/disbandRoom.ts";
import { GUILD_ID, OWNER, PLAYER_1, useLfgUseCases } from "./shared.ts";

describe(disbandRoom.name, () => {
    const lfg = useLfgUseCases();

    test("deletes the room identified by code", async () => {
        await lfg.useCases.createRoom({ guildId: GUILD_ID, owner: OWNER, code: "room" });
        await lfg.useCases.movePlayerToRoomByCode({ guildId: GUILD_ID, user: PLAYER_1, code: "room" });

        const response = await lfg.useCases.disbandRoom({ guildId: GUILD_ID, code: "room" });

        expect(response).toEqual({
            kind: EUseCaseResultKind.LFG_ROOM_DISBANDED,
            value: { userId: OWNER.id, code: "room" },
        });
        expect(await lfg.getRooms(GUILD_ID)).toEqual([]);
    });

    test("rejects missing rooms", async () => {
        const response = await lfg.useCases.disbandRoom({ guildId: GUILD_ID, code: "missing" });

        expect(response).toEqual({
            kind: EUseCaseResultKind.LFG_ROOM_NOT_FOUND,
            value: { code: "missing" },
        });
    });
});
