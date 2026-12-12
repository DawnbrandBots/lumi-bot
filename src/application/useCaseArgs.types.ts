import type { IUser } from "../domain/lfg/models/user.types.ts";
import type { EUseCase } from "./useCaseIds.ts";
import type TReadonlyArgs from "./utils/TReadonlyArgs.ts";

export type TUseCaseArgs = TReadonlyArgs<{
    [EUseCase.ADMIN_ADD_LFG_ROLE]: {
        guildId: string;
        roleId: string;
    };
    [EUseCase.ADMIN_CLEAR_LFG_CHANNEL]: {
        guildId: string;
    };
    [EUseCase.ADMIN_CLEAR_LFG_ROLE_PING_COOLDOWN]: {
        guildId: string;
    };
    [EUseCase.ADMIN_GET_GUILD_CONFIG]: {
        guildId: string;
    };
    [EUseCase.ADMIN_REMOVE_LFG_ROLE]: {
        guildId: string;
        roleId: string;
    };
    [EUseCase.ADMIN_SET_LFG_CHANNEL]: {
        guildId: string;
        channelId: string;
    };
    [EUseCase.ADMIN_SET_LFG_ROLE_PING_COOLDOWN]: {
        guildId: string;
        minutes: number;
    };
    [EUseCase.LFG_PING_ROLE]: { guildId: string; roleId: string; userId: string };
    [EUseCase.LFG_PING_CURRENT_ROOM]: { guildId: string; user: IUser };
    [EUseCase.LFG_PING_ROOM]: { guildId: string; code: string };
    [EUseCase.LFG_CHANGE_ROOM_CODE]: {
        guildId: string;
        code: string;
        newCode: string;
    };
    [EUseCase.LFG_CHANGE_OWNED_ROOM_CODE]: {
        guildId: string;
        owner: IUser;
        newCode: string;
    };
    [EUseCase.LFG_CREATE_ROOM]: {
        guildId: string;
        owner: IUser;
        code: string;
    };
    [EUseCase.LFG_DISBAND_ROOM]: {
        guildId: string;
        code: string;
    };
    [EUseCase.LFG_DISBAND_OWNED_ROOM]: {
        guildId: string;
        owner: IUser;
    };
    [EUseCase.LFG_GET_LFG_STATUS]: {
        guildId: string;
    };
    [EUseCase.LFG_GET_ROOM_LIST]: {
        guildId: string;
        omitFullRooms?: boolean;
    };
    [EUseCase.LFG_KICK_PLAYER_FROM_ROOM]: {
        guildId: string;
        target: IUser;
    };
    [EUseCase.LFG_KICK_PLAYER_FROM_OWNED_ROOM]: {
        guildId: string;
        owner: IUser;
        target: IUser;
    };
    [EUseCase.LFG_LEAVE_ROOM]: {
        guildId: string;
        user: IUser;
    };
    [EUseCase.LFG_MOVE_PLAYER_TO_ROOM_BY_CODE]: {
        guildId: string;
        user: IUser;
        code: string;
    };
    [EUseCase.LFG_MOVE_PLAYER_TO_ROOM_BY_ID]: {
        guildId: string;
        user: IUser;
        roomId: string;
    };
    [EUseCase.LFG_TRANSFER_ROOM_TO_PLAYER]: {
        guildId: string;
        code: string;
        target: IUser;
    };
    [EUseCase.LFG_SWAP_PLAYERS]: {
        guildId: string;
        firstUser: IUser;
        secondUser: IUser;
    };
    [EUseCase.LFG_TRANSFER_OWNED_ROOM_TO_PLAYER]: {
        guildId: string;
        owner: IUser;
        target: IUser;
    };
    [EUseCase.SEARCH_RESOLVE_SEARCH_INPUT]: string;
    [EUseCase.SEARCH_SUGGEST_SEARCH_RESULTS]: {
        input: string;
        limit?: number;
    };
}>;
