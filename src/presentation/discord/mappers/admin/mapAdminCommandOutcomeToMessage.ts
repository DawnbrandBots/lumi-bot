import { EAdminCommandResultKind, type TAdminCommandOutcome } from "../../commands/admin/outcome.types.ts";
import type { InteractionReplyOptions } from "discord.js";
import functify from "../../../../utils/functify.ts";
import applicationResult from "./mapAdminCommandOutcomeToMessage/applicationResult.ts";
import channelHelp from "./mapAdminCommandOutcomeToMessage/channelHelp.ts";
import cooldownHelp from "./mapAdminCommandOutcomeToMessage/cooldownHelp.ts";
import invalidAction from "./mapAdminCommandOutcomeToMessage/invalidAction.ts";
import invalidChannelType from "./mapAdminCommandOutcomeToMessage/invalidChannelType.ts";
import invalidOptions from "./mapAdminCommandOutcomeToMessage/invalidOptions.ts";
import missingPermission from "./mapAdminCommandOutcomeToMessage/missingPermission.ts";
import missingValue from "./mapAdminCommandOutcomeToMessage/missingValue.ts";
import notInGuild from "./mapAdminCommandOutcomeToMessage/notInGuild.ts";
import roleHelp from "./mapAdminCommandOutcomeToMessage/roleHelp.ts";

type TOutcomeOfKind<Kind extends EAdminCommandResultKind> = Extract<TAdminCommandOutcome, { kind: Kind }>;
const HANDLERS: { [Kind in EAdminCommandResultKind]: (outcome: TOutcomeOfKind<Kind>) => InteractionReplyOptions } = {
    [EAdminCommandResultKind.APPLICATION_RESULT]: applicationResult,
    [EAdminCommandResultKind.CHANNEL_HELP]: channelHelp,
    [EAdminCommandResultKind.ROLE_HELP]: roleHelp,
    [EAdminCommandResultKind.COOLDOWN_HELP]: cooldownHelp,
    [EAdminCommandResultKind.INVALID_OPTIONS]: invalidOptions,
    [EAdminCommandResultKind.MISSING_VALUE]: missingValue,
    [EAdminCommandResultKind.INVALID_ACTION]: invalidAction,
    [EAdminCommandResultKind.INVALID_CHANNEL_TYPE]: invalidChannelType,
    [EAdminCommandResultKind.NOT_IN_GUILD]: notInGuild,
    [EAdminCommandResultKind.MISSING_PERMISSION]: missingPermission,
};
const getHandler = functify(HANDLERS);

export default function mapAdminCommandOutcomeToMessage<Kind extends EAdminCommandResultKind>(
    outcome: TOutcomeOfKind<Kind>,
): InteractionReplyOptions {
    return getHandler(outcome.kind)(outcome);
}
