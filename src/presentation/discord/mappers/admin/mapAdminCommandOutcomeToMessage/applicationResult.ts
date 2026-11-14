import type { EAdminCommandResultKind } from "../../../commands/admin/outcome.types.ts";
import { EAdminResultKind, type TAdminResult } from "../../../../../application/admin/types.ts";
import type { InteractionReplyOptions } from "discord.js";
import functify from "../../../../../utils/functify.ts";
import lfgChannelSet from "./applicationResult/lfgChannelSet.ts";
import lfgChannelCleared from "./applicationResult/lfgChannelCleared.ts";
import lfgRolePingCooldownSet from "./applicationResult/lfgRolePingCooldownSet.ts";
import lfgRolePingCooldownCleared from "./applicationResult/lfgRolePingCooldownCleared.ts";
import lfgRoleAdded from "./applicationResult/lfgRoleAdded.ts";
import lfgRoleRemoved from "./applicationResult/lfgRoleRemoved.ts";
import lfgRoleAlreadyExists from "./applicationResult/lfgRoleAlreadyExists.ts";
import lfgRoleNotFound from "./applicationResult/lfgRoleNotFound.ts";
import lfgRoleLimitReached from "./applicationResult/lfgRoleLimitReached.ts";
import lfgRoleCannotBeEveryone from "./applicationResult/lfgRoleCannotBeEveryone.ts";
import lfgGetConfig from "./applicationResult/lfgGetConfig.ts";
import lfgGetRoleConfig from "./applicationResult/lfgGetRoleConfig.ts";

type TResultOfKind<Kind extends EAdminResultKind> = Extract<TAdminResult, { kind: Kind }>;

const HANDLERS: { [Kind in EAdminResultKind]: (result: TResultOfKind<Kind>) => InteractionReplyOptions } = {
    [EAdminResultKind.LFG_CHANNEL_SET]: lfgChannelSet,
    [EAdminResultKind.LFG_CHANNEL_CLEARED]: lfgChannelCleared,
    [EAdminResultKind.LFG_ROLE_PING_COOLDOWN_SET]: lfgRolePingCooldownSet,
    [EAdminResultKind.LFG_ROLE_PING_COOLDOWN_CLEARED]: lfgRolePingCooldownCleared,
    [EAdminResultKind.LFG_ROLE_ADDED]: lfgRoleAdded,
    [EAdminResultKind.LFG_ROLE_REMOVED]: lfgRoleRemoved,
    [EAdminResultKind.LFG_ROLE_ALREADY_EXISTS]: lfgRoleAlreadyExists,
    [EAdminResultKind.LFG_ROLE_NOT_FOUND]: lfgRoleNotFound,
    [EAdminResultKind.LFG_ROLE_LIMIT_REACHED]: lfgRoleLimitReached,
    [EAdminResultKind.LFG_ROLE_CANNOT_BE_EVERYONE]: lfgRoleCannotBeEveryone,
    [EAdminResultKind.LFG_GET_CONFIG]: lfgGetConfig,
    [EAdminResultKind.LFG_GET_ROLE_CONFIG]: lfgGetRoleConfig,
};
const getHandler = functify(HANDLERS);

export default function applicationResult<Kind extends EAdminResultKind>(arg: {
    readonly kind: EAdminCommandResultKind.APPLICATION_RESULT;
    readonly result: TResultOfKind<Kind>;
}) {
    return getHandler(arg.result.kind)(arg.result);
}
