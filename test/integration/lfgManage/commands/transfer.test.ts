import { describe, expect, test, vi } from "vitest";
import type { TLfgUseCases } from "../../../../src/application/lfg/useCases.types.ts";
import { ELfgResultKind } from "../../../../src/application/lfg/types.ts";
import { COMMANDS } from "../../../../src/composition/presentation/commands.ts";
import { GUILD_ID, PLAYER_ID, ROOM_CODE, ROOM_ID, getInteractionFixture, getGuildConfigMock } from "./fixtures.ts";

describe("/lfg-manage transfer", () => {
    test("handles transfer", async () => {
        const { interaction } = getInteractionFixture();
        const getGuildConfig = getGuildConfigMock();

        const transferRoomToPlayer = vi.fn<TLfgUseCases["transferRoomToPlayer"]>().mockResolvedValue({
            kind: ELfgResultKind.OWNERSHIP_TRANSFERRED,
            value: {
                userId: PLAYER_ID,
                targetId: PLAYER_ID,
                room: { id: ROOM_ID, code: ROOM_CODE, ownerId: PLAYER_ID, playerIds: [PLAYER_ID] },
            },
        });
        const replies = await COMMANDS["lfg-manage"]["transfer"](
            { useCases: { admin: { getGuildConfig }, lfg: { transferRoomToPlayer } } },
            interaction,
        );
        expect(transferRoomToPlayer).toHaveBeenCalledWith({
            guildId: GUILD_ID,
            code: ROOM_CODE,
            target: { id: PLAYER_ID },
        });
        expect(replies).toMatchSnapshot();
    });
});
