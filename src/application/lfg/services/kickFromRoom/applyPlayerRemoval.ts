import { ELfgPlayerRemovalKind } from "../../../../domain/lfg/models/playerRemoval.types.ts";
import type { IRoom } from "../../../../domain/lfg/models/room.types.ts";
import type { TLfgServices } from "../../types.ts";

export default function applyPlayerRemoval(arg: {
    room: IRoom;
    userId: string;
    removalResult: Awaited<ReturnType<TLfgServices["removePlayerFromRoom"]>>;
}): IRoom {
    return {
        ...arg.room,
        ownerId:
            arg.removalResult.kind === ELfgPlayerRemovalKind.OWNERSHIP_TRANSFERRED
                ? arg.removalResult.newOwnerId
                : arg.room.ownerId,
        playerIds: arg.room.playerIds.filter((playerId) => playerId !== arg.userId),
    };
}
