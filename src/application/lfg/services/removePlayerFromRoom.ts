import type { EService } from "../../serviceIds.ts";
import type { TLfgPlayerRemovalResult } from "../../../domain/lfg/models/playerRemoval.types.ts";
import { ELfgPlayerRemovalKind } from "../../../domain/lfg/models/playerRemoval.types.ts";
import type { TLfgServiceBase } from "../serviceBase.types.ts";

export const removePlayerFromRoom: TLfgServiceBase<
    EService.LFG_REMOVE_PLAYER_FROM_ROOM,
    "repositories.lfg.removeRoom" | "repositories.lfg.removeRoomPlayer" | "repositories.lfg.setRoomOwner"
> = async function (dependencies, { room, userId }): Promise<TLfgPlayerRemovalResult> {
    const nextPlayerId = room.playerIds.find((playerId) => playerId !== userId);
    if (!nextPlayerId) {
        await dependencies.repositories.lfg.removeRoom({ roomId: room.id });
        return { kind: ELfgPlayerRemovalKind.ROOM_DELETED };
    }

    await dependencies.repositories.lfg.removeRoomPlayer({ roomId: room.id, userId });

    if (room.ownerId === userId) {
        await dependencies.repositories.lfg.setRoomOwner({ roomId: room.id, ownerId: nextPlayerId });
        return { kind: ELfgPlayerRemovalKind.OWNERSHIP_TRANSFERRED, newOwnerId: nextPlayerId };
    }

    return { kind: ELfgPlayerRemovalKind.LEFT_ROOM_NORMALLY };
};
