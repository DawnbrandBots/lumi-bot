import type { IRoom } from "../domain/lfg/models/room.types.ts";
import type { IUser } from "../domain/lfg/models/user.types.ts";
import type { EService } from "./serviceIds.ts";
import type TReadonlyArgs from "./utils/TReadonlyArgs.ts";

export type TServiceArgs = TReadonlyArgs<{
    [EService.LFG_CHANGE_ROOM_CODE_IN_ROOM]: {
        guildId: string;
        room: IRoom;
        newCode: string;
    };
    [EService.LFG_GET_OWNED_ROOM]: {
        guildId: string;
        owner: IUser;
    };
    [EService.LFG_KICK_FROM_ROOM]: {
        guildId: string;
        room: IRoom;
        target: IUser;
    };
    [EService.LFG_MOVE_PLAYER_TO_EXISTING_ROOM]: {
        guildId: string;
        user: IUser;
        room: IRoom;
    };
    [EService.LFG_REMOVE_PLAYER_FROM_ROOM]: {
        room: IRoom;
        userId: string;
    };
    [EService.LFG_TRANSFER_ROOM]: {
        guildId: string;
        room: IRoom;
        target: IUser;
    };
}>;
