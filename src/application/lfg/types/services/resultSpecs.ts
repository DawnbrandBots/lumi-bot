import type { TLfgPlayerRemovalResult } from "../../../../domain/lfg/models/playerRemoval.types.ts";
import type ELfgResultKind from "../resultKinds.ts";
import type TLfgResultOfKind from "../resultOfKind.ts";
import type { IRoom } from "../../../../domain/lfg/models/room.types.ts";

type TLfgServiceResultSpecs = {
    changeRoomCodeInRoom:
        ELfgResultKind.ROOM_CODE_CHANGED | ELfgResultKind.INVALID_ROOM_CODE | ELfgResultKind.ROOM_ALREADY_EXISTS;
    getOwnedRoom:
        | { readonly success: true; readonly value: { readonly room: IRoom } }
        | {
              readonly success: false;
              readonly value: TLfgResultOfKind<ELfgResultKind.NOT_IN_A_ROOM | ELfgResultKind.NOT_ROOM_OWNER>;
          };
    kickFromRoom: ELfgResultKind.PLAYER_KICKED | ELfgResultKind.PLAYER_NOT_IN_ROOM;
    movePlayerToExistingRoom:
        ELfgResultKind.ROOM_JOINED | ELfgResultKind.ALREADY_IN_TARGET_ROOM | ELfgResultKind.ROOM_IS_FULL;
    removePlayerFromRoom: TLfgPlayerRemovalResult;
    transferRoom:
        | ELfgResultKind.OWNERSHIP_TRANSFERRED
        | ELfgResultKind.CANNOT_TRANSFER_TO_YOURSELF
        | ELfgResultKind.PLAYER_NOT_IN_ROOM;
};

export default TLfgServiceResultSpecs;
