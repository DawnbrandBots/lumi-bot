import ELfgCommandResultKind from "../../commands/lfg/resultKinds.ts";
import type TLfgCommandResult from "../../commands/lfg/result.ts";
import functify from "../../../../utils/functify.ts";
import type { TLfgCommandCaseArg } from "./mapLfgCommandResultToMessageBase.types.ts";
import applicationResult from "./mapLfgCommandResultToMessageBase/applicationResult.ts";
import help from "./mapLfgCommandResultToMessageBase/help.ts";
import lfgChannelNotFound from "./mapLfgCommandResultToMessageBase/lfgChannelNotFound.ts";
import lfgRoleCannotBeEveryone from "./mapLfgCommandResultToMessageBase/lfgRoleCannotBeEveryone.ts";
import lfgRoleNotConfigured from "./mapLfgCommandResultToMessageBase/lfgRoleNotConfigured.ts";
import lfgRoleNotFound from "./mapLfgCommandResultToMessageBase/lfgRoleNotFound.ts";
import lfgRoleOnCooldown from "./mapLfgCommandResultToMessageBase/lfgRoleOnCooldown.ts";
import lfgRolePinged from "./mapLfgCommandResultToMessageBase/lfgRolePinged.ts";
import notInGuild from "./mapLfgCommandResultToMessageBase/notInGuild.ts";

type TLfgMessage = ReturnType<typeof applicationResult> | ReturnType<typeof lfgRolePinged>;
type THandlers = { [Kind in TLfgCommandResult["kind"]]: (arg: TLfgCommandCaseArg<Kind>) => TLfgMessage };

const HANDLERS: THandlers = {
    [ELfgCommandResultKind.APPLICATION_RESULT]: applicationResult,
    [ELfgCommandResultKind.HELP]: help,
    [ELfgCommandResultKind.LFG_CHANNEL_NOT_FOUND]: lfgChannelNotFound,
    [ELfgCommandResultKind.LFG_ROLE_CANNOT_BE_EVERYONE]: lfgRoleCannotBeEveryone,
    [ELfgCommandResultKind.LFG_ROLE_NOT_CONFIGURED]: lfgRoleNotConfigured,
    [ELfgCommandResultKind.LFG_ROLE_NOT_FOUND]: lfgRoleNotFound,
    [ELfgCommandResultKind.LFG_ROLE_ON_COOLDOWN]: lfgRoleOnCooldown,
    [ELfgCommandResultKind.LFG_ROLE_PINGED]: lfgRolePinged,
    [ELfgCommandResultKind.NOT_IN_GUILD]: notInGuild,
};
const getHandler = functify(HANDLERS);

export default function mapLfgCommandResultToMessageBase<Kind extends TLfgCommandResult["kind"]>(
    arg: TLfgCommandCaseArg<Kind>,
): TLfgMessage {
    return getHandler(arg.result.kind)(arg);
}
