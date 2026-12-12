import type { ChatInputCommandInteraction, InteractionReplyOptions } from "discord.js";
import type { TCommandInput } from "../commands/options.types.ts";
import type { TCommandDependencies, TParsedCommandRunHandler } from "../commands/types.ts";

export default function runPublicCommand<Outcome extends { readonly kind: string }>(arg: {
    readonly command: (
        dependencies: TCommandDependencies,
        input: TCommandInput<ChatInputCommandInteraction, object>,
    ) => Outcome;
    readonly mapOutcomeToMessage: (outcome: Outcome) => InteractionReplyOptions;
}): TParsedCommandRunHandler<ChatInputCommandInteraction, object> {
    return async (dependencies, input) => {
        await input.interaction.reply(arg.mapOutcomeToMessage(arg.command(dependencies, input)));
    };
}
