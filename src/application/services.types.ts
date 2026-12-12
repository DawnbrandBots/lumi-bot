import type { TApplicationDependencies } from "./dependencies.types.ts";
import type { TServiceDependencyPaths } from "./serviceDependencies.types.ts";
import type { EService } from "./serviceIds.ts";
import type { TServiceSignature, TServicesByName } from "./serviceSignatures.types.ts";
import type TOperationBase from "./utils/TOperationBase.ts";

export type TServices = {
    readonly [Id in EService]: TOperationBase<
        TApplicationDependencies,
        TServiceSignature<Id>,
        TServiceDependencyPaths[Id]
    >;
};

export type TApplicationServicesByName = TServicesByName<{
    changeRoomCodeInRoom: EService.LFG_CHANGE_ROOM_CODE_IN_ROOM;
    getOwnedRoom: EService.LFG_GET_OWNED_ROOM;
    kickFromRoom: EService.LFG_KICK_FROM_ROOM;
    movePlayerToExistingRoom: EService.LFG_MOVE_PLAYER_TO_EXISTING_ROOM;
    removePlayerFromRoom: EService.LFG_REMOVE_PLAYER_FROM_ROOM;
    transferRoom: EService.LFG_TRANSFER_ROOM;
}>;
