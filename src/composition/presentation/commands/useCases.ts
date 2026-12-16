import type { TApplicationUseCases } from "../../../application/useCases.types.ts";
import type { MaybePromise } from "../../../utils/types.ts";

export enum EUseCase {
    ADMIN_SET_LFG_ROLE_PING_COOLDOWN = "ADMIN_SET_LFG_ROLE_PING_COOLDOWN",
    ADMIN_SET_LFG_CHANNEL = "ADMIN_SET_LFG_CHANNEL",
    ADMIN_REMOVE_LFG_ROLE = "ADMIN_REMOVE_LFG_ROLE",
    ADMIN_CLEAR_LFG_ROLE_PING_COOLDOWN = "ADMIN_CLEAR_LFG_ROLE_PING_COOLDOWN",
    ADMIN_CLEAR_LFG_CHANNEL = "ADMIN_CLEAR_LFG_CHANNEL",
    ADMIN_ADD_LFG_ROLE = "ADMIN_ADD_LFG_ROLE",
    LFG_KICK_PLAYER_FROM_OWNED_ROOM = "LFG_KICK_PLAYER_FROM_OWNED_ROOM",
    ADMIN_GET_GUILD_CONFIG = "ADMIN_GET_GUILD_CONFIG",
    LFG_CHANGE_OWNED_ROOM_CODE = "LFG_CHANGE_OWNED_ROOM_CODE",
    LFG_CHANGE_ROOM_CODE = "LFG_CHANGE_ROOM_CODE",
    LFG_CREATE_ROOM = "LFG_CREATE_ROOM",
    LFG_DISBAND_OWNED_ROOM = "LFG_DISBAND_OWNED_ROOM",
    LFG_DISBAND_ROOM = "LFG_DISBAND_ROOM",
    LFG_GET_LFG_STATUS = "LFG_GET_LFG_STATUS",
    LFG_KICK_PLAYER_FROM_ROOM = "LFG_KICK_PLAYER_FROM_ROOM",
    LFG_LEAVE_ROOM = "LFG_LEAVE_ROOM",
    LFG_MOVE_PLAYER_TO_ROOM_BY_CODE = "LFG_MOVE_PLAYER_TO_ROOM_BY_CODE",
    LFG_PING_CURRENT_ROOM = "LFG_PING_CURRENT_ROOM",
    LFG_PING_ROLE = "LFG_PING_ROLE",
    LFG_PING_ROOM = "LFG_PING_ROOM",
    LFG_SWAP_PLAYERS = "LFG_SWAP_PLAYERS",
    LFG_TRANSFER_OWNED_ROOM_TO_PLAYER = "LFG_TRANSFER_OWNED_ROOM_TO_PLAYER",
    LFG_TRANSFER_ROOM_TO_PLAYER = "LFG_TRANSFER_ROOM_TO_PLAYER",
    SEARCH_RESOLVE_SEARCH_INPUT = "SEARCH_RESOLVE_SEARCH_INPUT",
}

const USE_CASE_LOOKUP = {
    [EUseCase.ADMIN_SET_LFG_ROLE_PING_COOLDOWN]: (useCases: TApplicationUseCases) =>
        useCases.admin.setLfgRolePingCooldown,
    [EUseCase.ADMIN_SET_LFG_CHANNEL]: (useCases: TApplicationUseCases) => useCases.admin.setLfgChannel,
    [EUseCase.ADMIN_REMOVE_LFG_ROLE]: (useCases: TApplicationUseCases) => useCases.admin.removeLfgRole,
    [EUseCase.ADMIN_CLEAR_LFG_ROLE_PING_COOLDOWN]: (useCases: TApplicationUseCases) =>
        useCases.admin.clearLfgRolePingCooldown,
    [EUseCase.ADMIN_CLEAR_LFG_CHANNEL]: (useCases: TApplicationUseCases) => useCases.admin.clearLfgChannel,
    [EUseCase.ADMIN_ADD_LFG_ROLE]: (useCases: TApplicationUseCases) => useCases.admin.addLfgRole,
    [EUseCase.LFG_KICK_PLAYER_FROM_OWNED_ROOM]: (useCases: TApplicationUseCases) =>
        useCases.lfg.kickPlayerFromOwnedRoom,
    [EUseCase.ADMIN_GET_GUILD_CONFIG]: (useCases: TApplicationUseCases) => useCases.admin.getGuildConfig,
    [EUseCase.LFG_CHANGE_OWNED_ROOM_CODE]: (useCases: TApplicationUseCases) => useCases.lfg.changeOwnedRoomCode,
    [EUseCase.LFG_CHANGE_ROOM_CODE]: (useCases: TApplicationUseCases) => useCases.lfg.changeRoomCode,
    [EUseCase.LFG_CREATE_ROOM]: (useCases: TApplicationUseCases) => useCases.lfg.createRoom,
    [EUseCase.LFG_DISBAND_OWNED_ROOM]: (useCases: TApplicationUseCases) => useCases.lfg.disbandOwnedRoom,
    [EUseCase.LFG_DISBAND_ROOM]: (useCases: TApplicationUseCases) => useCases.lfg.disbandRoom,
    [EUseCase.LFG_GET_LFG_STATUS]: (useCases: TApplicationUseCases) => useCases.lfg.getLfgStatus,
    [EUseCase.LFG_KICK_PLAYER_FROM_ROOM]: (useCases: TApplicationUseCases) => useCases.lfg.kickPlayerFromRoom,
    [EUseCase.LFG_LEAVE_ROOM]: (useCases: TApplicationUseCases) => useCases.lfg.leaveRoom,
    [EUseCase.LFG_MOVE_PLAYER_TO_ROOM_BY_CODE]: (useCases: TApplicationUseCases) => useCases.lfg.movePlayerToRoomByCode,
    [EUseCase.LFG_PING_CURRENT_ROOM]: (useCases: TApplicationUseCases) => useCases.lfg.pingCurrentRoom,
    [EUseCase.LFG_PING_ROLE]: (useCases: TApplicationUseCases) => useCases.lfg.pingRole,
    [EUseCase.LFG_PING_ROOM]: (useCases: TApplicationUseCases) => useCases.lfg.pingRoom,
    [EUseCase.LFG_SWAP_PLAYERS]: (useCases: TApplicationUseCases) => useCases.lfg.swapPlayers,
    [EUseCase.LFG_TRANSFER_OWNED_ROOM_TO_PLAYER]: (useCases: TApplicationUseCases) =>
        useCases.lfg.transferOwnedRoomToPlayer,
    [EUseCase.LFG_TRANSFER_ROOM_TO_PLAYER]: (useCases: TApplicationUseCases) => useCases.lfg.transferRoomToPlayer,
    [EUseCase.SEARCH_RESOLVE_SEARCH_INPUT]: (useCases: TApplicationUseCases) => useCases.search.resolveSearchInput,
} satisfies Record<EUseCase, (useCases: TApplicationUseCases) => unknown>;

type TUseCases = { [Kind in EUseCase]: ReturnType<(typeof USE_CASE_LOOKUP)[Kind]> };
export type TUseCaseArguments = { [Kind in EUseCase]: Parameters<TUseCases[Kind]>[0] };
export type TUseCaseResults = { [Kind in EUseCase]: Awaited<ReturnType<TUseCases[Kind]>> };

export const USE_CASE_SELECTORS: {
    readonly [Kind in EUseCase]: (
        useCases: TApplicationUseCases,
    ) => (arg: TUseCaseArguments[Kind]) => MaybePromise<TUseCaseResults[Kind]>;
} = USE_CASE_LOOKUP;
