import type { EService } from "./serviceIds.ts";

export type TServiceDependencyPaths = {
    [EService.LFG_CHANGE_ROOM_CODE_IN_ROOM]: "repositories.lfg.changeRoomCode" | "repositories.lfg.findRoomByCode";
    [EService.LFG_GET_OWNED_ROOM]: "repositories.lfg.findRoomByUser";
    [EService.LFG_KICK_FROM_ROOM]: "repositories.lfg.findRoomByUser" | "services.removePlayerFromRoom";
    [EService.LFG_MOVE_PLAYER_TO_EXISTING_ROOM]:
        "repositories.lfg.findRoomByUser" | "repositories.lfg.moveUserToRoom" | "services.removePlayerFromRoom";
    [EService.LFG_REMOVE_PLAYER_FROM_ROOM]:
        "repositories.lfg.removeRoom" | "repositories.lfg.removeRoomPlayer" | "repositories.lfg.setRoomOwner";
    [EService.LFG_TRANSFER_ROOM]: "repositories.lfg.findRoomByUser" | "repositories.lfg.setRoomOwner";
};
