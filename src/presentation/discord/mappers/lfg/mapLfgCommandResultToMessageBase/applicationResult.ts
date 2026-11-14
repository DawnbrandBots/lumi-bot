import type ELfgCommandResultKind from "../../../commands/lfg/resultKinds.ts";
import { ELfgResultKind } from "../../../../../application/lfg/types.ts";
import functify from "../../../../../utils/functify.ts";
import type { TLfgCaseArg, TLfgCaseKind } from "./applicationResult.types.ts";
import status from "./applicationResult/status.ts";
import roomCreated from "./applicationResult/roomCreated.ts";
import roomCodeChanged from "./applicationResult/roomCodeChanged.ts";
import roomJoined from "./applicationResult/roomJoined.ts";
import ownershipTransferred from "./applicationResult/ownershipTransferred.ts";
import playerKicked from "./applicationResult/playerKicked.ts";
import roomLeft from "./applicationResult/roomLeft.ts";
import roomDisbanded from "./applicationResult/roomDisbanded.ts";
import roomPinged from "./applicationResult/roomPinged.ts";
import invalidRoomCode from "./applicationResult/invalidRoomCode.ts";
import alreadyInARoom from "./applicationResult/alreadyInARoom.ts";
import roomAlreadyExists from "./applicationResult/roomAlreadyExists.ts";
import roomNotFound from "./applicationResult/roomNotFound.ts";
import alreadyInTargetRoom from "./applicationResult/alreadyInTargetRoom.ts";
import roomIsFull from "./applicationResult/roomIsFull.ts";
import cannotTransferToYourself from "./applicationResult/cannotTransferToYourself.ts";
import playerNotInRoom from "./applicationResult/playerNotInRoom.ts";
import notRoomOwner from "./applicationResult/notRoomOwner.ts";
import cannotKickYourself from "./applicationResult/cannotKickYourself.ts";
import notInARoom from "./applicationResult/notInARoom.ts";

type TLfgMappedMessage = ReturnType<typeof status> | ReturnType<typeof roomCreated> | ReturnType<typeof roomPinged>;
type TLfgHandlers = { [Kind in TLfgCaseKind]: (arg: TLfgCaseArg<Kind>) => TLfgMappedMessage };

const LFG_HANDLERS: TLfgHandlers = {
    [ELfgResultKind.STATUS]: status,
    [ELfgResultKind.ROOM_CREATED]: roomCreated,
    [ELfgResultKind.ROOM_CODE_CHANGED]: roomCodeChanged,
    [ELfgResultKind.ROOM_JOINED]: roomJoined,
    [ELfgResultKind.OWNERSHIP_TRANSFERRED]: ownershipTransferred,
    [ELfgResultKind.PLAYER_KICKED]: playerKicked,
    [ELfgResultKind.ROOM_LEFT]: roomLeft,
    [ELfgResultKind.ROOM_DISBANDED]: roomDisbanded,
    [ELfgResultKind.ROOM_PINGED]: roomPinged,
    [ELfgResultKind.INVALID_ROOM_CODE]: invalidRoomCode,
    [ELfgResultKind.ALREADY_IN_A_ROOM]: alreadyInARoom,
    [ELfgResultKind.ROOM_ALREADY_EXISTS]: roomAlreadyExists,
    [ELfgResultKind.ROOM_NOT_FOUND]: roomNotFound,
    [ELfgResultKind.ALREADY_IN_TARGET_ROOM]: alreadyInTargetRoom,
    [ELfgResultKind.ROOM_IS_FULL]: roomIsFull,
    [ELfgResultKind.CANNOT_TRANSFER_TO_YOURSELF]: cannotTransferToYourself,
    [ELfgResultKind.PLAYER_NOT_IN_ROOM]: playerNotInRoom,
    [ELfgResultKind.NOT_ROOM_OWNER]: notRoomOwner,
    [ELfgResultKind.CANNOT_KICK_YOURSELF]: cannotKickYourself,
    [ELfgResultKind.NOT_IN_A_ROOM]: notInARoom,
};
const getLfgHandler = functify(LFG_HANDLERS);

export default function applicationResult<Kind extends TLfgCaseKind>(arg: {
    readonly result: {
        readonly kind: ELfgCommandResultKind.APPLICATION_RESULT;
        readonly result: TLfgCaseArg<Kind>["result"];
    };
    readonly callerId: string;
    readonly isPublic?: boolean;
}) {
    return getLfgHandler(arg.result.result.kind)({
        result: arg.result.result,
        callerId: arg.callerId,
        isPublic: arg.isPublic,
    });
}
