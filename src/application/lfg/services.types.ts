import type { EService } from "../serviceIds.ts";
import type { TServicesByName } from "../serviceSignatures.types.ts";

export type TLfgServices = TServicesByName<{
    changeRoomCodeInRoom: EService.LFG_CHANGE_ROOM_CODE_IN_ROOM;
    getOwnedRoom: EService.LFG_GET_OWNED_ROOM;
    kickFromRoom: EService.LFG_KICK_FROM_ROOM;
    movePlayerToExistingRoom: EService.LFG_MOVE_PLAYER_TO_EXISTING_ROOM;
    removePlayerFromRoom: EService.LFG_REMOVE_PLAYER_FROM_ROOM;
    transferRoom: EService.LFG_TRANSFER_ROOM;
}>;
