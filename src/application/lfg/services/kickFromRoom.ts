import type { EService } from "../../serviceIds.ts";
import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import { ELfgPlayerRemovalKind } from "../../../domain/lfg/models/playerRemoval.types.ts";
import type { IRoom } from "../../../domain/lfg/models/room.types.ts";
import type { TLfgServiceBase } from "../serviceBase.types.ts";
import type { TServiceResults } from "../../serviceResults.types.ts";

function applyPlayerRemoval(
    room: IRoom,
    userId: string,
    removalResult: TServiceResults[EService.LFG_REMOVE_PLAYER_FROM_ROOM],
): IRoom {
    return {
        ...room,
        ownerId:
            removalResult.kind === ELfgPlayerRemovalKind.OWNERSHIP_TRANSFERRED
                ? removalResult.newOwnerId
                : room.ownerId,
        playerIds: room.playerIds.filter((playerId) => playerId !== userId),
    };
}

export const kickFromRoom: TLfgServiceBase<
    EService.LFG_KICK_FROM_ROOM,
    "repositories.lfg.findRoomByUser" | "services.removePlayerFromRoom"
> = async function (dependencies, { guildId, room, target }) {
    const targetRoom = await dependencies.repositories.lfg.findRoomByUser({ guildId, userId: target.id });
    if (targetRoom?.id !== room.id) {
        return {
            kind: EUseCaseResultKind.LFG_TARGET_USER_NOT_IN_TARGET_ROOM,
            value: { ownerId: room.ownerId, targetId: target.id, code: room.code },
        } as const;
    }

    const removalResult = await dependencies.services.removePlayerFromRoom({ room, userId: target.id });
    return {
        kind: EUseCaseResultKind.LFG_PLAYER_KICKED,
        value: {
            userId: room.ownerId,
            targetId: target.id,
            room: applyPlayerRemoval(room, target.id, removalResult),
            removalResult,
        },
    } as const;
};
