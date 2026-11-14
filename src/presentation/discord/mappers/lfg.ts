import ELfgCommandResultKind from "../commands/lfg/resultKinds.ts";
import type TLfgCommandResult from "../commands/lfg/result.ts";
import functify from "../../../utils/functify.ts";
import type { TLfgCommandCaseArg } from "./lfg/types/lfg.ts";
import applicationResult from "./lfg/applicationResult.ts";
import help from "./lfg/help.ts";
import lfgChannelNotFound from "./lfg/lfgChannelNotFound.ts";
import lfgRoleCannotBeEveryone from "./lfg/lfgRoleCannotBeEveryone.ts";
import lfgRoleNotConfigured from "./lfg/lfgRoleNotConfigured.ts";
import lfgRoleNotFound from "./lfg/lfgRoleNotFound.ts";
import lfgRoleOnCooldown from "./lfg/lfgRoleOnCooldown.ts";
import lfgRolePinged from "./lfg/lfgRolePinged.ts";
import notInGuild from "./lfg/notInGuild.ts";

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

export default function lfg<Kind extends TLfgCommandResult["kind"]>(arg: TLfgCommandCaseArg<Kind>): TLfgMessage {
    return getHandler(arg.result.kind)(arg);
}
