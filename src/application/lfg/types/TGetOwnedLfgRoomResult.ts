import type ELfgResultKind from "./ELfgResultKind.ts";
import type TLfgResultOfKind from "./TLfgResultOfKind.ts";
import type { IRoom } from "../../../domain/lfg/models/room.types.ts";

type TGetOwnedLfgRoomResult =
    | {
          readonly success: true;
          readonly value: { readonly room: IRoom };
      }
    | {
          readonly success: false;
          readonly value: TLfgResultOfKind<ELfgResultKind.NOT_IN_A_ROOM | ELfgResultKind.NOT_ROOM_OWNER>;
      };

export default TGetOwnedLfgRoomResult;
