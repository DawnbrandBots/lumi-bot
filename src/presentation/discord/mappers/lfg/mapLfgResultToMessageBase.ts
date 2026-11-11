import { ELfgResultKind } from "../../../../application/lfg/types.ts";
import functify from "../../../../utils/functify.ts";
import type { TLfgCaseArg, TLfgCaseKind } from "./mapLfgResultToMessageBase.types.ts";
import mapStatus from "./mapLfgResultToMessageBase/mapStatus.ts";
import mapRoomCreated from "./mapLfgResultToMessageBase/mapRoomCreated.ts";
import mapRoomCodeChanged from "./mapLfgResultToMessageBase/mapRoomCodeChanged.ts";
import mapRoomJoined from "./mapLfgResultToMessageBase/mapRoomJoined.ts";
import mapOwnershipTransferred from "./mapLfgResultToMessageBase/mapOwnershipTransferred.ts";
import mapPlayerKicked from "./mapLfgResultToMessageBase/mapPlayerKicked.ts";
import mapRoomLeft from "./mapLfgResultToMessageBase/mapRoomLeft.ts";
import mapRoomDisbanded from "./mapLfgResultToMessageBase/mapRoomDisbanded.ts";
import mapHelp from "./mapLfgResultToMessageBase/mapHelp.ts";
import mapRoomPinged from "./mapLfgResultToMessageBase/mapRoomPinged.ts";
import mapLfgRolePinged from "./mapLfgResultToMessageBase/mapLfgRolePinged.ts";
import mapInvalidRoomCode from "./mapLfgResultToMessageBase/mapInvalidRoomCode.ts";
import mapAlreadyInARoom from "./mapLfgResultToMessageBase/mapAlreadyInARoom.ts";
import mapRoomAlreadyExists from "./mapLfgResultToMessageBase/mapRoomAlreadyExists.ts";
import mapRoomNotFound from "./mapLfgResultToMessageBase/mapRoomNotFound.ts";
import mapAlreadyInTargetRoom from "./mapLfgResultToMessageBase/mapAlreadyInTargetRoom.ts";
import mapRoomIsFull from "./mapLfgResultToMessageBase/mapRoomIsFull.ts";
import mapCannotTransferToYourself from "./mapLfgResultToMessageBase/mapCannotTransferToYourself.ts";
import mapPlayerNotInRoom from "./mapLfgResultToMessageBase/mapPlayerNotInRoom.ts";
import mapNotRoomOwner from "./mapLfgResultToMessageBase/mapNotRoomOwner.ts";
import mapCannotKickYourself from "./mapLfgResultToMessageBase/mapCannotKickYourself.ts";
import mapNotInARoom from "./mapLfgResultToMessageBase/mapNotInARoom.ts";
import mapLfgChannelNotFound from "./mapLfgResultToMessageBase/mapLfgChannelNotFound.ts";
import mapLfgRoleCannotBeEveryone from "./mapLfgResultToMessageBase/mapLfgRoleCannotBeEveryone.ts";
import mapLfgRoleNotConfigured from "./mapLfgResultToMessageBase/mapLfgRoleNotConfigured.ts";
import mapLfgRoleNotFound from "./mapLfgResultToMessageBase/mapLfgRoleNotFound.ts";
import mapLfgRoleOnCooldown from "./mapLfgResultToMessageBase/mapLfgRoleOnCooldown.ts";

type TLfgMappedMessage =
    | ReturnType<typeof mapStatus>
    | ReturnType<typeof mapRoomCreated>
    | ReturnType<typeof mapRoomPinged>
    | ReturnType<typeof mapLfgRolePinged>;
type TLfgHandlers = { [Kind in TLfgCaseKind]: (arg: TLfgCaseArg<Kind>) => TLfgMappedMessage };

const LFG_HANDLERS: TLfgHandlers = {
    [ELfgResultKind.STATUS]: mapStatus,
    [ELfgResultKind.ROOM_CREATED]: mapRoomCreated,
    [ELfgResultKind.ROOM_CODE_CHANGED]: mapRoomCodeChanged,
    [ELfgResultKind.ROOM_JOINED]: mapRoomJoined,
    [ELfgResultKind.OWNERSHIP_TRANSFERRED]: mapOwnershipTransferred,
    [ELfgResultKind.PLAYER_KICKED]: mapPlayerKicked,
    [ELfgResultKind.ROOM_LEFT]: mapRoomLeft,
    [ELfgResultKind.ROOM_DISBANDED]: mapRoomDisbanded,
    [ELfgResultKind.HELP]: mapHelp,
    [ELfgResultKind.ROOM_PINGED]: mapRoomPinged,
    [ELfgResultKind.LFG_ROLE_PINGED]: mapLfgRolePinged,
    [ELfgResultKind.INVALID_ROOM_CODE]: mapInvalidRoomCode,
    [ELfgResultKind.ALREADY_IN_A_ROOM]: mapAlreadyInARoom,
    [ELfgResultKind.ROOM_ALREADY_EXISTS]: mapRoomAlreadyExists,
    [ELfgResultKind.ROOM_NOT_FOUND]: mapRoomNotFound,
    [ELfgResultKind.ALREADY_IN_TARGET_ROOM]: mapAlreadyInTargetRoom,
    [ELfgResultKind.ROOM_IS_FULL]: mapRoomIsFull,
    [ELfgResultKind.CANNOT_TRANSFER_TO_YOURSELF]: mapCannotTransferToYourself,
    [ELfgResultKind.PLAYER_NOT_IN_ROOM]: mapPlayerNotInRoom,
    [ELfgResultKind.NOT_ROOM_OWNER]: mapNotRoomOwner,
    [ELfgResultKind.CANNOT_KICK_YOURSELF]: mapCannotKickYourself,
    [ELfgResultKind.NOT_IN_A_ROOM]: mapNotInARoom,
    [ELfgResultKind.LFG_CHANNEL_NOT_FOUND]: mapLfgChannelNotFound,
    [ELfgResultKind.LFG_ROLE_CANNOT_BE_EVERYONE]: mapLfgRoleCannotBeEveryone,
    [ELfgResultKind.LFG_ROLE_NOT_CONFIGURED]: mapLfgRoleNotConfigured,
    [ELfgResultKind.LFG_ROLE_NOT_FOUND]: mapLfgRoleNotFound,
    [ELfgResultKind.LFG_ROLE_ON_COOLDOWN]: mapLfgRoleOnCooldown,
};
const getLfgHandler = functify(LFG_HANDLERS);

export default function mapLfgResultToMessageBase<Kind extends TLfgCaseKind>(arg: TLfgCaseArg<Kind>) {
    return getLfgHandler(arg.result.kind)(arg);
}
