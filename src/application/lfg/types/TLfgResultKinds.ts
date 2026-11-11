import type ELfgResultKind from "./ELfgResultKind.ts";

type TLfgResultKinds = {
    pingCurrentRoom: ELfgResultKind.ROOM_PINGED | ELfgResultKind.NOT_IN_A_ROOM;
    pingRoom: ELfgResultKind.ROOM_PINGED | ELfgResultKind.ROOM_NOT_FOUND;
    getLfgStatus: ELfgResultKind.STATUS;
    getRoomList: ELfgResultKind.ROOM_LIST;
    createRoom:
        | ELfgResultKind.ROOM_CREATED
        | ELfgResultKind.INVALID_ROOM_CODE
        | ELfgResultKind.ALREADY_IN_A_ROOM
        | ELfgResultKind.ROOM_ALREADY_EXISTS;
    changeOwnedRoomCode:
        | ELfgResultKind.ROOM_CODE_CHANGED
        | ELfgResultKind.INVALID_ROOM_CODE
        | ELfgResultKind.ROOM_ALREADY_EXISTS
        | ELfgResultKind.NOT_ROOM_OWNER
        | ELfgResultKind.NOT_IN_A_ROOM;
    changeRoomCode:
        | ELfgResultKind.ROOM_CODE_CHANGED
        | ELfgResultKind.INVALID_ROOM_CODE
        | ELfgResultKind.ROOM_ALREADY_EXISTS
        | ELfgResultKind.ROOM_NOT_FOUND;
    movePlayerToRoomByCode:
        | ELfgResultKind.ROOM_JOINED
        | ELfgResultKind.ROOM_NOT_FOUND
        | ELfgResultKind.ALREADY_IN_TARGET_ROOM
        | ELfgResultKind.ROOM_IS_FULL;
    movePlayerToRoomById:
        | ELfgResultKind.ROOM_JOINED
        | ELfgResultKind.ROOM_NOT_FOUND
        | ELfgResultKind.ALREADY_IN_TARGET_ROOM
        | ELfgResultKind.ROOM_IS_FULL;
    transferRoomToPlayer:
        | ELfgResultKind.OWNERSHIP_TRANSFERRED
        | ELfgResultKind.CANNOT_TRANSFER_TO_YOURSELF
        | ELfgResultKind.PLAYER_NOT_IN_ROOM
        | ELfgResultKind.ROOM_NOT_FOUND;
    transferOwnedRoomToPlayer:
        | ELfgResultKind.OWNERSHIP_TRANSFERRED
        | ELfgResultKind.CANNOT_TRANSFER_TO_YOURSELF
        | ELfgResultKind.PLAYER_NOT_IN_ROOM
        | ELfgResultKind.NOT_ROOM_OWNER
        | ELfgResultKind.NOT_IN_A_ROOM;
    kickPlayerFromRoom:
        ELfgResultKind.PLAYER_KICKED | ELfgResultKind.PLAYER_NOT_IN_ROOM | ELfgResultKind.ROOM_NOT_FOUND;
    kickPlayerFromOwnedRoom:
        | ELfgResultKind.PLAYER_KICKED
        | ELfgResultKind.CANNOT_KICK_YOURSELF
        | ELfgResultKind.PLAYER_NOT_IN_ROOM
        | ELfgResultKind.NOT_ROOM_OWNER
        | ELfgResultKind.NOT_IN_A_ROOM;
    leaveRoom: ELfgResultKind.ROOM_LEFT | ELfgResultKind.NOT_IN_A_ROOM;
    disbandRoom: ELfgResultKind.ROOM_DISBANDED | ELfgResultKind.ROOM_NOT_FOUND;
    disbandOwnedRoom: ELfgResultKind.ROOM_DISBANDED | ELfgResultKind.NOT_ROOM_OWNER | ELfgResultKind.NOT_IN_A_ROOM;
};

export default TLfgResultKinds;
