import type { InteractionReplyOptions } from "discord.js";
import type { TCommandRunHandler } from "../commands/types.ts";

export default function runPublicCommand<Outcome extends { readonly kind: string }>(arg: {
    readonly command: () => Outcome;
    readonly mapOutcomeToMessage: (outcome: Outcome) => InteractionReplyOptions;
}): TCommandRunHandler {
    return async (_dependencies, interaction) => {
        await interaction.reply(arg.mapOutcomeToMessage(arg.command()));
    };
}
