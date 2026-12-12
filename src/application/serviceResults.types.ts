import type { TLfgPlayerRemovalResult } from "../domain/lfg/models/playerRemoval.types.ts";
import type { IRoom } from "../domain/lfg/models/room.types.ts";
import type { EService } from "./serviceIds.ts";
import type { EUseCaseResultKind } from "./useCaseResultKinds.ts";
import type { TUseCaseResultOfKind } from "./useCaseResults.types.ts";

type TOwnedRoomFailure = TUseCaseResultOfKind<
    EUseCaseResultKind.LFG_NOT_IN_A_ROOM | EUseCaseResultKind.LFG_NOT_ROOM_OWNER
>;

type TGetOwnedLfgRoomResult =
    | {
          readonly success: true;
          readonly value: { readonly room: IRoom };
      }
    | {
          readonly success: false;
          readonly value: TOwnedRoomFailure;
      };

export type TServiceResults = {
    [EService.LFG_CHANGE_ROOM_CODE_IN_ROOM]: TUseCaseResultOfKind<
        | EUseCaseResultKind.LFG_ROOM_CODE_CHANGED
        | EUseCaseResultKind.LFG_INVALID_ROOM_CODE
        | EUseCaseResultKind.LFG_ROOM_ALREADY_EXISTS
    >;
    [EService.LFG_GET_OWNED_ROOM]: TGetOwnedLfgRoomResult;
    [EService.LFG_KICK_FROM_ROOM]: TUseCaseResultOfKind<
        EUseCaseResultKind.LFG_PLAYER_KICKED | EUseCaseResultKind.LFG_TARGET_USER_NOT_IN_TARGET_ROOM
    >;
    [EService.LFG_MOVE_PLAYER_TO_EXISTING_ROOM]: TUseCaseResultOfKind<
        | EUseCaseResultKind.LFG_ROOM_JOINED
        | EUseCaseResultKind.LFG_ALREADY_IN_TARGET_ROOM
        | EUseCaseResultKind.LFG_ROOM_IS_FULL
    >;
    [EService.LFG_REMOVE_PLAYER_FROM_ROOM]: TLfgPlayerRemovalResult;
    [EService.LFG_TRANSFER_ROOM]: TUseCaseResultOfKind<
        | EUseCaseResultKind.LFG_OWNERSHIP_TRANSFERRED
        | EUseCaseResultKind.LFG_CANNOT_TRANSFER_TO_YOURSELF
        | EUseCaseResultKind.LFG_TARGET_USER_NOT_IN_TARGET_ROOM
    >;
};
