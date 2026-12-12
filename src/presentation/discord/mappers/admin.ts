import { MessageFlags, inlineCode, type InteractionReplyOptions } from "discord.js";
import functify from "../../../utils/functify.ts";
import { EAdminCommandResultKind, type TAdminCommandOutcome } from "../commands/admin/outcome.types.ts";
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
    [Kind in EAdminCommandResultKind]: (outcome: TAdminCommandOutcome<Kind>) => InteractionReplyOptions;
};

const HANDLERS: THandlers = {
    [EAdminCommandResultKind.APPLICATION_RESULT]: (outcome) => applicationResult(outcome.result),
    [EAdminCommandResultKind.CHANNEL_HELP]: channelHelp,
    [EAdminCommandResultKind.ROLE_HELP]: roleHelp,
    [EAdminCommandResultKind.COOLDOWN_HELP]: cooldownHelp,
    [EAdminCommandResultKind.INVALID_OPTIONS]: () =>
        createErrorMessage<InteractionReplyOptions>({
            embed: { description: "Invalid options" },
            flags: [MessageFlags.Ephemeral],
        }),
    [EAdminCommandResultKind.MISSING_VALUE]: (outcome) =>
        createErrorMessage<InteractionReplyOptions>({
            embed: { description: MISSING_VALUE_DESCRIPTIONS[outcome.value] },
            flags: [MessageFlags.Ephemeral],
        }),
    [EAdminCommandResultKind.INVALID_ACTION]: (outcome) =>
        createErrorMessage<InteractionReplyOptions>({
            embed: { description: `Action must be ${outcome.actions.map(inlineCode).join(" or ")}.` },
            flags: [MessageFlags.Ephemeral],
        }),
    [EAdminCommandResultKind.INVALID_CHANNEL_TYPE]: () =>
        createErrorMessage<InteractionReplyOptions>({
            embed: { description: "Only guild text channels can be used as the LFG public channel." },
            flags: [MessageFlags.Ephemeral],
        }),
    [EAdminCommandResultKind.NOT_IN_GUILD]: () =>
        createErrorMessage<InteractionReplyOptions>({
            embed: {
                title: "Admin unavailable",
                description: "Admin commands are only available in servers.",
            },
            flags: MessageFlags.Ephemeral,
        }),
    [EAdminCommandResultKind.MISSING_PERMISSION]: () =>
        createErrorMessage<InteractionReplyOptions>({
            embed: {
                title: "Missing permission",
                description: "You need the Manage Server permission to use admin commands.",
            },
            flags: MessageFlags.Ephemeral,
        }),
};
const getHandler = functify<THandlers>(HANDLERS);

export default function admin<Kind extends EAdminCommandResultKind>(
    outcome: TAdminCommandOutcome<Kind>,
): InteractionReplyOptions {
    return getHandler<Kind>(outcome.kind)(outcome);
}
