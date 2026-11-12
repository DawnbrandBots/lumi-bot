import type { IRoom } from "../../../../domain/lfg/models/room.types.ts";
import type { IUser } from "../../../../domain/lfg/models/user.types.ts";
import type TReadonlyArgs from "../../../utils/TReadonlyArgs.ts";

type TLfgServiceArgs = TReadonlyArgs<{
    changeRoomCodeInRoom: {
        guildId: string;
        room: IRoom;
        newCode: string;
    };
    getOwnedRoom: {
        guildId: string;
        owner: IUser;
    };
    kickFromRoom: {
        guildId: string;
        room: IRoom;
        target: IUser;
    };
    movePlayerToExistingRoom: {
        guildId: string;
        user: IUser;
        room: IRoom;
    };
    removePlayerFromRoom: {
        room: IRoom;
        userId: string;
    };
    transferRoom: {
        guildId: string;
        room: IRoom;
        target: IUser;
    };
}>;

export default TLfgServiceArgs;
