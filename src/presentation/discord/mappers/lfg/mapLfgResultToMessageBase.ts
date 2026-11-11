import { ELfgResultKind } from "../../../../application/lfg/types.ts";
import functify from "../../../../utils/functify.ts";
import type { TLfgCaseArg, TLfgCaseKind } from "./mapLfgResultToMessageBase.types.ts";
import status from "./mapLfgResultToMessageBase/status.ts";
import roomCreated from "./mapLfgResultToMessageBase/roomCreated.ts";
import roomCodeChanged from "./mapLfgResultToMessageBase/roomCodeChanged.ts";
import roomJoined from "./mapLfgResultToMessageBase/roomJoined.ts";
import ownershipTransferred from "./mapLfgResultToMessageBase/ownershipTransferred.ts";
import playerKicked from "./mapLfgResultToMessageBase/playerKicked.ts";
import roomLeft from "./mapLfgResultToMessageBase/roomLeft.ts";
import roomDisbanded from "./mapLfgResultToMessageBase/roomDisbanded.ts";
import help from "./mapLfgResultToMessageBase/help.ts";
import roomPinged from "./mapLfgResultToMessageBase/roomPinged.ts";
import lfgRolePinged from "./mapLfgResultToMessageBase/lfgRolePinged.ts";
import invalidRoomCode from "./mapLfgResultToMessageBase/invalidRoomCode.ts";
import alreadyInARoom from "./mapLfgResultToMessageBase/alreadyInARoom.ts";
import roomAlreadyExists from "./mapLfgResultToMessageBase/roomAlreadyExists.ts";
import roomNotFound from "./mapLfgResultToMessageBase/roomNotFound.ts";
import alreadyInTargetRoom from "./mapLfgResultToMessageBase/alreadyInTargetRoom.ts";
import roomIsFull from "./mapLfgResultToMessageBase/roomIsFull.ts";
import cannotTransferToYourself from "./mapLfgResultToMessageBase/cannotTransferToYourself.ts";
import playerNotInRoom from "./mapLfgResultToMessageBase/playerNotInRoom.ts";
import notRoomOwner from "./mapLfgResultToMessageBase/notRoomOwner.ts";
import cannotKickYourself from "./mapLfgResultToMessageBase/cannotKickYourself.ts";
import notInARoom from "./mapLfgResultToMessageBase/notInARoom.ts";
import lfgChannelNotFound from "./mapLfgResultToMessageBase/lfgChannelNotFound.ts";
import lfgRoleCannotBeEveryone from "./mapLfgResultToMessageBase/lfgRoleCannotBeEveryone.ts";
import lfgRoleNotConfigured from "./mapLfgResultToMessageBase/lfgRoleNotConfigured.ts";
import lfgRoleNotFound from "./mapLfgResultToMessageBase/lfgRoleNotFound.ts";
import lfgRoleOnCooldown from "./mapLfgResultToMessageBase/lfgRoleOnCooldown.ts";

type TLfgMappedMessage =
    | ReturnType<typeof status>
    | ReturnType<typeof roomCreated>
    | ReturnType<typeof roomPinged>
    | ReturnType<typeof lfgRolePinged>;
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
    [ELfgResultKind.HELP]: help,
    [ELfgResultKind.ROOM_PINGED]: roomPinged,
    [ELfgResultKind.LFG_ROLE_PINGED]: lfgRolePinged,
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
    [ELfgResultKind.LFG_CHANNEL_NOT_FOUND]: lfgChannelNotFound,
    [ELfgResultKind.LFG_ROLE_CANNOT_BE_EVERYONE]: lfgRoleCannotBeEveryone,
    [ELfgResultKind.LFG_ROLE_NOT_CONFIGURED]: lfgRoleNotConfigured,
    [ELfgResultKind.LFG_ROLE_NOT_FOUND]: lfgRoleNotFound,
    [ELfgResultKind.LFG_ROLE_ON_COOLDOWN]: lfgRoleOnCooldown,
};
const getLfgHandler = functify(LFG_HANDLERS);

export default function mapLfgResultToMessageBase<Kind extends TLfgCaseKind>(arg: TLfgCaseArg<Kind>) {
    return getLfgHandler(arg.result.kind)(arg);
}
