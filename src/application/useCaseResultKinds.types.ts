import type { EUseCase } from "./useCaseIds.ts";
import type { EUseCaseResultKind } from "./useCaseResultKinds.ts";

export type TUseCaseResultKinds = {
    readonly [EUseCase.ADMIN_ADD_LFG_ROLE]:
        | EUseCaseResultKind.LFG_ROLE_ADDED
        | EUseCaseResultKind.LFG_ROLE_ALREADY_EXISTS
        | EUseCaseResultKind.LFG_ROLE_LIMIT_REACHED
        | EUseCaseResultKind.LFG_ROLE_CANNOT_BE_EVERYONE;
    readonly [EUseCase.ADMIN_CLEAR_LFG_CHANNEL]: EUseCaseResultKind.LFG_CHANNEL_CLEARED;
    readonly [EUseCase.ADMIN_CLEAR_LFG_ROLE_PING_COOLDOWN]: EUseCaseResultKind.LFG_ROLE_PING_COOLDOWN_CLEARED;
    readonly [EUseCase.ADMIN_GET_GUILD_CONFIG]: EUseCaseResultKind.LFG_GET_CONFIG;
    readonly [EUseCase.ADMIN_REMOVE_LFG_ROLE]:
        EUseCaseResultKind.LFG_ROLE_REMOVED | EUseCaseResultKind.LFG_ROLE_CONFIG_NOT_FOUND;
    readonly [EUseCase.ADMIN_SET_LFG_CHANNEL]: EUseCaseResultKind.LFG_CHANNEL_SET;
    readonly [EUseCase.ADMIN_SET_LFG_ROLE_PING_COOLDOWN]: EUseCaseResultKind.LFG_ROLE_PING_COOLDOWN_SET;
    readonly [EUseCase.LFG_PING_ROLE]:
        | EUseCaseResultKind.LFG_CHANNEL_NOT_FOUND
        | EUseCaseResultKind.LFG_ROLE_CANNOT_BE_EVERYONE
        | EUseCaseResultKind.LFG_ROLE_NOT_CONFIGURED
        | EUseCaseResultKind.LFG_ROLE_NOT_FOUND
        | EUseCaseResultKind.LFG_ROLE_ON_COOLDOWN
        | EUseCaseResultKind.LFG_ROLE_PING_COOLDOWN_UPDATED;
    readonly [EUseCase.LFG_PING_CURRENT_ROOM]:
        EUseCaseResultKind.LFG_ROOM_PINGED | EUseCaseResultKind.LFG_NOT_IN_A_ROOM | EUseCaseResultKind.LFG_CHANNEL_NOT_SET;
    readonly [EUseCase.LFG_PING_ROOM]:
        EUseCaseResultKind.LFG_ROOM_PINGED | EUseCaseResultKind.LFG_ROOM_NOT_FOUND | EUseCaseResultKind.LFG_CHANNEL_NOT_SET;
    readonly [EUseCase.LFG_GET_LFG_STATUS]: EUseCaseResultKind.LFG_STATUS;
    readonly [EUseCase.LFG_GET_ROOM_LIST]: EUseCaseResultKind.LFG_ROOM_LIST;
    readonly [EUseCase.LFG_CREATE_ROOM]:
        | EUseCaseResultKind.LFG_ROOM_CREATED
        | EUseCaseResultKind.LFG_INVALID_ROOM_CODE
        | EUseCaseResultKind.LFG_ALREADY_IN_A_ROOM
        | EUseCaseResultKind.LFG_ROOM_ALREADY_EXISTS;
    readonly [EUseCase.LFG_CHANGE_OWNED_ROOM_CODE]:
        | EUseCaseResultKind.LFG_ROOM_CODE_CHANGED
        | EUseCaseResultKind.LFG_INVALID_ROOM_CODE
        | EUseCaseResultKind.LFG_ROOM_ALREADY_EXISTS
        | EUseCaseResultKind.LFG_NOT_ROOM_OWNER
        | EUseCaseResultKind.LFG_NOT_IN_A_ROOM;
    readonly [EUseCase.LFG_CHANGE_ROOM_CODE]:
        | EUseCaseResultKind.LFG_ROOM_CODE_CHANGED
        | EUseCaseResultKind.LFG_INVALID_ROOM_CODE
        | EUseCaseResultKind.LFG_ROOM_ALREADY_EXISTS
        | EUseCaseResultKind.LFG_ROOM_NOT_FOUND;
    readonly [EUseCase.LFG_MOVE_PLAYER_TO_ROOM_BY_CODE]:
        | EUseCaseResultKind.LFG_ROOM_JOINED
        | EUseCaseResultKind.LFG_ROOM_NOT_FOUND
        | EUseCaseResultKind.LFG_ALREADY_IN_TARGET_ROOM
        | EUseCaseResultKind.LFG_ROOM_IS_FULL;
    readonly [EUseCase.LFG_MOVE_PLAYER_TO_ROOM_BY_ID]:
        | EUseCaseResultKind.LFG_ROOM_JOINED
        | EUseCaseResultKind.LFG_ROOM_NOT_FOUND
        | EUseCaseResultKind.LFG_ALREADY_IN_TARGET_ROOM
        | EUseCaseResultKind.LFG_ROOM_IS_FULL;
    readonly [EUseCase.LFG_SWAP_PLAYERS]:
        | EUseCaseResultKind.LFG_PLAYERS_SWAPPED
        | EUseCaseResultKind.LFG_ATTEMPTED_TO_SWAP_THE_SAME_PLAYER
        | EUseCaseResultKind.LFG_CANNOT_SWAP_TWO_PLAYERS_NOT_IN_A_ROOM
        | EUseCaseResultKind.LFG_CANNOT_SWAP_PLAYERS_IN_SAME_ROOM;
    readonly [EUseCase.LFG_TRANSFER_ROOM_TO_PLAYER]:
        | EUseCaseResultKind.LFG_OWNERSHIP_TRANSFERRED
        | EUseCaseResultKind.LFG_CANNOT_TRANSFER_TO_YOURSELF
        | EUseCaseResultKind.LFG_TARGET_USER_NOT_IN_TARGET_ROOM
        | EUseCaseResultKind.LFG_ROOM_NOT_FOUND;
    readonly [EUseCase.LFG_TRANSFER_OWNED_ROOM_TO_PLAYER]:
        | EUseCaseResultKind.LFG_OWNERSHIP_TRANSFERRED
        | EUseCaseResultKind.LFG_CANNOT_TRANSFER_TO_YOURSELF
        | EUseCaseResultKind.LFG_TARGET_USER_NOT_IN_TARGET_ROOM
        | EUseCaseResultKind.LFG_NOT_ROOM_OWNER
        | EUseCaseResultKind.LFG_NOT_IN_A_ROOM;
    readonly [EUseCase.LFG_KICK_PLAYER_FROM_ROOM]:
        | EUseCaseResultKind.LFG_PLAYER_KICKED
        | EUseCaseResultKind.LFG_TARGET_USER_NOT_IN_TARGET_ROOM
        | EUseCaseResultKind.LFG_TARGET_USER_NOT_IN_ANY_ROOM;
    readonly [EUseCase.LFG_KICK_PLAYER_FROM_OWNED_ROOM]:
        | EUseCaseResultKind.LFG_PLAYER_KICKED
        | EUseCaseResultKind.LFG_CANNOT_KICK_YOURSELF
        | EUseCaseResultKind.LFG_TARGET_USER_NOT_IN_TARGET_ROOM
        | EUseCaseResultKind.LFG_NOT_ROOM_OWNER
        | EUseCaseResultKind.LFG_NOT_IN_A_ROOM;
    readonly [EUseCase.LFG_LEAVE_ROOM]: EUseCaseResultKind.LFG_ROOM_LEFT | EUseCaseResultKind.LFG_NOT_IN_A_ROOM;
    readonly [EUseCase.LFG_DISBAND_ROOM]: EUseCaseResultKind.LFG_ROOM_DISBANDED | EUseCaseResultKind.LFG_ROOM_NOT_FOUND;
    readonly [EUseCase.LFG_DISBAND_OWNED_ROOM]:
        EUseCaseResultKind.LFG_ROOM_DISBANDED | EUseCaseResultKind.LFG_NOT_ROOM_OWNER | EUseCaseResultKind.LFG_NOT_IN_A_ROOM;
    readonly [EUseCase.SEARCH_RESOLVE_SEARCH_INPUT]:
        | EUseCaseResultKind.SEARCH_SUCCESS
        | EUseCaseResultKind.SEARCH_INPUT_TOO_LONG
        | EUseCaseResultKind.SEARCH_NO_RESULT
        | EUseCaseResultKind.SEARCH_FOUND_BY_ENGINE_BUT_NOT_BY_DB;
    readonly [EUseCase.SEARCH_SUGGEST_SEARCH_RESULTS]: EUseCaseResultKind.SEARCH_SUGGESTIONS;
};
