import type ELfgResultKind from "./ELfgResultKind.ts";
import type TLfgResultOfKind from "./TLfgResultOfKind.ts";

type TLfgResultTypes = {
    pingCurrentRoom: TLfgResultOfKind<ELfgResultKind.ROOM_PINGED | ELfgResultKind.NOT_IN_A_ROOM>;
    pingRoom: TLfgResultOfKind<ELfgResultKind.ROOM_PINGED | ELfgResultKind.ROOM_NOT_FOUND>;
    getLfgStatus: TLfgResultOfKind<ELfgResultKind.STATUS>;
    getRoomList: TLfgResultOfKind<ELfgResultKind.ROOM_LIST>;
    createRoom: TLfgResultOfKind<
        | ELfgResultKind.ROOM_CREATED
        | ELfgResultKind.INVALID_ROOM_CODE
        | ELfgResultKind.ALREADY_IN_A_ROOM
        | ELfgResultKind.ROOM_ALREADY_EXISTS
    >;
    changeOwnedRoomCode: TLfgResultOfKind<
        | ELfgResultKind.ROOM_CODE_CHANGED
        | ELfgResultKind.INVALID_ROOM_CODE
        | ELfgResultKind.ROOM_ALREADY_EXISTS
        | ELfgResultKind.NOT_ROOM_OWNER
        | ELfgResultKind.NOT_IN_A_ROOM
    >;
    changeRoomCode: TLfgResultOfKind<
        | ELfgResultKind.ROOM_CODE_CHANGED
        | ELfgResultKind.INVALID_ROOM_CODE
        | ELfgResultKind.ROOM_ALREADY_EXISTS
        | ELfgResultKind.ROOM_NOT_FOUND
    >;
    movePlayerToRoomByCode: TLfgResultOfKind<
        | ELfgResultKind.ROOM_JOINED
        | ELfgResultKind.ROOM_NOT_FOUND
        | ELfgResultKind.ALREADY_IN_TARGET_ROOM
        | ELfgResultKind.ROOM_IS_FULL
    >;
    movePlayerToRoomById: TLfgResultOfKind<
        | ELfgResultKind.ROOM_JOINED
        | ELfgResultKind.ROOM_NOT_FOUND
        | ELfgResultKind.ALREADY_IN_TARGET_ROOM
        | ELfgResultKind.ROOM_IS_FULL
    >;
    transferRoomToPlayer: TLfgResultOfKind<
        | ELfgResultKind.OWNERSHIP_TRANSFERRED
        | ELfgResultKind.CANNOT_TRANSFER_TO_YOURSELF
        | ELfgResultKind.PLAYER_NOT_IN_ROOM
        | ELfgResultKind.ROOM_NOT_FOUND
    >;
    transferOwnedRoomToPlayer: TLfgResultOfKind<
        | ELfgResultKind.OWNERSHIP_TRANSFERRED
        | ELfgResultKind.CANNOT_TRANSFER_TO_YOURSELF
        | ELfgResultKind.PLAYER_NOT_IN_ROOM
        | ELfgResultKind.NOT_ROOM_OWNER
        | ELfgResultKind.NOT_IN_A_ROOM
    >;
    kickPlayerFromRoom: TLfgResultOfKind<
        ELfgResultKind.PLAYER_KICKED | ELfgResultKind.PLAYER_NOT_IN_ROOM | ELfgResultKind.ROOM_NOT_FOUND
    >;
    kickPlayerFromOwnedRoom: TLfgResultOfKind<
        | ELfgResultKind.PLAYER_KICKED
        | ELfgResultKind.CANNOT_KICK_YOURSELF
        | ELfgResultKind.PLAYER_NOT_IN_ROOM
        | ELfgResultKind.NOT_ROOM_OWNER
        | ELfgResultKind.NOT_IN_A_ROOM
    >;
    leaveRoom: TLfgResultOfKind<ELfgResultKind.ROOM_LEFT | ELfgResultKind.NOT_IN_A_ROOM>;
    disbandRoom: TLfgResultOfKind<ELfgResultKind.ROOM_DISBANDED | ELfgResultKind.ROOM_NOT_FOUND>;
    disbandOwnedRoom: TLfgResultOfKind<
        ELfgResultKind.ROOM_DISBANDED | ELfgResultKind.NOT_ROOM_OWNER | ELfgResultKind.NOT_IN_A_ROOM
    >;
};

export default TLfgResultTypes;
