import type TReadonlyArgs from "../../../utils/TReadonlyArgs.ts";
import type { IUser } from "../../../../domain/lfg/models/user.types.ts";

type TLfgUseCaseArgs = TReadonlyArgs<{
    pingCurrentRoom: { guildId: string; user: IUser };
    pingRoom: { guildId: string; code: string };
    changeRoomCode: {
        guildId: string;
        code: string;
        newCode: string;
    };
    changeOwnedRoomCode: {
        guildId: string;
        owner: IUser;
        newCode: string;
    };
    createRoom: {
        guildId: string;
        owner: IUser;
        code: string;
    };
    disbandRoom: {
        guildId: string;
        code: string;
    };
    disbandOwnedRoom: {
        guildId: string;
        owner: IUser;
    };
    getLfgStatus: {
        guildId: string;
    };
    getRoomList: {
        guildId: string;
        omitFullRooms?: boolean;
    };
    kickPlayerFromRoom: {
        guildId: string;
        code: string;
        target: IUser;
    };
    kickPlayerFromOwnedRoom: {
        guildId: string;
        owner: IUser;
        target: IUser;
    };
    leaveRoom: {
        guildId: string;
        user: IUser;
    };
    movePlayerToRoomByCode: {
        guildId: string;
        user: IUser;
        code: string;
    };
    movePlayerToRoomById: {
        guildId: string;
        user: IUser;
        roomId: string;
    };
    transferRoomToPlayer: {
        guildId: string;
        code: string;
        target: IUser;
    };
    transferOwnedRoomToPlayer: {
        guildId: string;
        owner: IUser;
        target: IUser;
    };
}>;

export default TLfgUseCaseArgs;
