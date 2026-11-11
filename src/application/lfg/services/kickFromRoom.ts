import type { TLfgServiceBase } from "../types.ts";
import { ELfgResultKind } from "../types.ts";
import applyPlayerRemoval from "./kickFromRoom/applyPlayerRemoval.ts";

export const kickFromRoom: TLfgServiceBase<
    "kickFromRoom",
    "repositories.lfg.findRoomByUser" | "services.removePlayerFromRoom"
> = async function (dependencies, { guildId, room, target }) {
    const targetRoom = await dependencies.repositories.lfg.findRoomByUser({ guildId, userId: target.id });
    if (targetRoom?.id !== room.id) {
        return {
            kind: ELfgResultKind.PLAYER_NOT_IN_ROOM,
            value: { ownerId: room.ownerId, targetId: target.id, code: room.code },
        } as const;
    }

    const removalResult = await dependencies.services.removePlayerFromRoom({ room, userId: target.id });
    return {
        kind: ELfgResultKind.PLAYER_KICKED,
        value: {
            userId: room.ownerId,
            targetId: target.id,
            room: applyPlayerRemoval({ room, userId: target.id, removalResult }),
            removalResult,
        },
    } as const;
};
