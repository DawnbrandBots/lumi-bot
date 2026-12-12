import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import { ELfgPlayerRemovalKind } from "../../../domain/lfg/models/playerRemoval.types.ts";
import type { IRoom } from "../../../domain/lfg/models/room.types.ts";
import type { TLfgServiceBase, TLfgServices } from "../types.ts";

function applyPlayerRemoval(
    room: IRoom,
    userId: string,
    removalResult: Awaited<ReturnType<TLfgServices["removePlayerFromRoom"]>>,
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
    "kickFromRoom",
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
