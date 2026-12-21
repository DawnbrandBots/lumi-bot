import { MessageFlags, inlineCode, type InteractionReplyOptions } from "discord.js";
import functify from "../../../utils/functify.ts";
import { EAdminCommandResultKind, type TAdminCommandResult } from "../commands/admin/result.types.ts";
import { createErrorMessage } from "../message.ts";
import applicationResult from "./admin/applicationResult.ts";
import channelHelp from "./admin/channelHelp.ts";
import cooldownHelp from "./admin/cooldownHelp.ts";
import roleHelp from "./admin/roleHelp.ts";

const MISSING_VALUE_DESCRIPTIONS = {
    channel: "Missing channel",
    role: "Missing role",
    minutes: "Missing minutes",
} as const;

type THandlers = {
    [Kind in EAdminCommandResultKind]: (commandResult: TAdminCommandResult<Kind>) => InteractionReplyOptions;
};

export const HANDLERS: THandlers = {
    [EAdminCommandResultKind.APPLICATION_RESULT]: (commandResult) => applicationResult(commandResult.result),
    [EAdminCommandResultKind.CHANNEL_HELP]: channelHelp,
    [EAdminCommandResultKind.ROLE_HELP]: roleHelp,
    [EAdminCommandResultKind.COOLDOWN_HELP]: cooldownHelp,
    [EAdminCommandResultKind.INVALID_OPTIONS]: () =>
        createErrorMessage<InteractionReplyOptions>({
            embed: { description: "Invalid options" },
            flags: [MessageFlags.Ephemeral],
        }),
    [EAdminCommandResultKind.MISSING_VALUE]: (commandResult) =>
        createErrorMessage<InteractionReplyOptions>({
            embed: { description: MISSING_VALUE_DESCRIPTIONS[commandResult.value] },
            flags: [MessageFlags.Ephemeral],
        }),
    [EAdminCommandResultKind.INVALID_ACTION]: (commandResult) =>
        createErrorMessage<InteractionReplyOptions>({
            embed: { description: `Action must be ${commandResult.actions.map(inlineCode).join(" or ")}.` },
            flags: [MessageFlags.Ephemeral],
        }),
    [EAdminCommandResultKind.INVALID_CHANNEL_TYPE]: () =>
        createErrorMessage<InteractionReplyOptions>({
            embed: { description: "Only guild text channels can be used as the LFG public channel." },
            flags: [MessageFlags.Ephemeral],
        }),
};
const getHandler = functify<THandlers>(HANDLERS);

export default function admin<Kind extends EAdminCommandResultKind>(
    commandResult: TAdminCommandResult<Kind>,
): InteractionReplyOptions {
    return getHandler<Kind>(commandResult.kind)(commandResult);
}
