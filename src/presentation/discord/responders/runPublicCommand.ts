import type { InteractionReplyOptions } from "discord.js";
import { SHOW_RESPONSE_OPTION_NAME } from "../commands/constants.ts";
import type { TCommandRunHandler } from "../commands/types.ts";
import withEphemeralReply from "../utils/withEphemeralReply.ts";

export default function runPublicCommand<CommandResult extends { readonly kind: string }>(arg: {
    readonly command: () => CommandResult;
    readonly mapCommandResultToMessage: (commandResult: CommandResult) => InteractionReplyOptions;
}): TCommandRunHandler {
    return (_dependencies, interaction) => {
        const message = arg.mapCommandResultToMessage(arg.command());
        const showResponse = interaction.options.getBoolean(SHOW_RESPONSE_OPTION_NAME, false);
        return [showResponse ? message : withEphemeralReply(message)];
    };
}
