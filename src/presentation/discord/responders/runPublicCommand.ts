import type { InteractionReplyOptions } from "discord.js";
import { MessageFlags } from "discord.js";
import { SHOW_RESPONSE_OPTION_NAME } from "../commands/constants.ts";
import type { TCommandRunHandler } from "../commands/types.ts";

export default function runPublicCommand<Outcome extends { readonly kind: string }>(arg: {
    readonly command: () => Outcome;
    readonly mapOutcomeToMessage: (outcome: Outcome) => InteractionReplyOptions;
}): TCommandRunHandler {
    return async (_dependencies, interaction) => {
        const message = arg.mapOutcomeToMessage(arg.command());
        const showResponse = interaction.options.getBoolean(SHOW_RESPONSE_OPTION_NAME, false);
        await interaction.reply(
            showResponse ? message : { ...message, flags: [message.flags ?? [], MessageFlags.Ephemeral] },
        );
    };
}
