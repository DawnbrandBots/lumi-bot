import type { EUseCase } from "./useCaseIds.ts";

export type TUseCaseDependencyPaths = {
    [EUseCase.ADMIN_ADD_LFG_ROLE]: "repositories.admin.listLfgRoles" | "repositories.admin.addLfgRole";
    [EUseCase.ADMIN_CLEAR_LFG_CHANNEL]: "repositories.admin.clearLfgChannel";
    [EUseCase.ADMIN_CLEAR_LFG_ROLE_PING_COOLDOWN]: "repositories.admin.clearLfgRolePingCooldown";
    [EUseCase.ADMIN_GET_GUILD_CONFIG]: "repositories.admin.getGuildConfig";
    [EUseCase.ADMIN_REMOVE_LFG_ROLE]: "repositories.admin.getLfgRole" | "repositories.admin.removeLfgRole";
    [EUseCase.ADMIN_SET_LFG_CHANNEL]: "repositories.admin.setLfgChannel";
    [EUseCase.ADMIN_SET_LFG_ROLE_PING_COOLDOWN]: "repositories.admin.setLfgRolePingCooldown";
    [EUseCase.LFG_CHANGE_OWNED_ROOM_CODE]: "services.getOwnedRoom" | "services.changeRoomCodeInRoom";
    [EUseCase.LFG_CHANGE_ROOM_CODE]: "repositories.lfg.findRoomByCode" | "services.changeRoomCodeInRoom";
    [EUseCase.LFG_CREATE_ROOM]:
        "repositories.lfg.findRoomByUser" | "repositories.lfg.findRoomByCode" | "repositories.lfg.createRoom";
    [EUseCase.LFG_DISBAND_OWNED_ROOM]: "services.getOwnedRoom" | "repositories.lfg.removeRoom";
    [EUseCase.LFG_DISBAND_ROOM]: "repositories.lfg.findRoomByCode" | "repositories.lfg.removeRoom";
    [EUseCase.LFG_GET_LFG_STATUS]: "repositories.admin.getGuildConfig" | "repositories.lfg.listRooms";
    [EUseCase.LFG_GET_ROOM_LIST]: "repositories.lfg.listRooms";
    [EUseCase.LFG_KICK_PLAYER_FROM_OWNED_ROOM]: "services.getOwnedRoom" | "services.kickFromRoom";
    [EUseCase.LFG_KICK_PLAYER_FROM_ROOM]: "repositories.lfg.findRoomByUser" | "services.kickFromRoom";
    [EUseCase.LFG_LEAVE_ROOM]: "repositories.lfg.findRoomByUser" | "services.removePlayerFromRoom";
    [EUseCase.LFG_MOVE_PLAYER_TO_ROOM_BY_CODE]: "repositories.lfg.findRoomByCode" | "services.movePlayerToExistingRoom";
    [EUseCase.LFG_MOVE_PLAYER_TO_ROOM_BY_ID]: "repositories.lfg.findRoomById" | "services.movePlayerToExistingRoom";
    [EUseCase.LFG_PING_CURRENT_ROOM]: "repositories.lfg.findRoomByUser" | "repositories.admin.getGuildConfig";
    [EUseCase.LFG_PING_ROLE]:
        | "repositories.admin.getGuildConfig"
        | "repositories.admin.getLfgRole"
        | "repositories.admin.setLfgRoleLastPingedAt"
        | "discord";
    [EUseCase.LFG_PING_ROOM]: "repositories.lfg.findRoomByCode" | "repositories.admin.getGuildConfig";
    [EUseCase.LFG_SWAP_PLAYERS]: "repositories.lfg.findRoomByUser" | "repositories.lfg.swapPlayers";
    [EUseCase.LFG_TRANSFER_OWNED_ROOM_TO_PLAYER]: "services.getOwnedRoom" | "services.transferRoom";
    [EUseCase.LFG_TRANSFER_ROOM_TO_PLAYER]: "repositories.lfg.findRoomByCode" | "services.transferRoom";
    [EUseCase.SEARCH_RESOLVE_SEARCH_INPUT]:
        "queries.search.getBestSearchIndexEntry" | "queries.search.getEntityByKindAndId";
    [EUseCase.SEARCH_SUGGEST_SEARCH_RESULTS]: "queries.search.getSearchIndexEntries";
};
