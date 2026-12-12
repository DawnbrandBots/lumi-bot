import type { ChatInputCommandInteraction, InteractionReplyOptions } from "discord.js";
import type { TOutcomeResponder } from "../../commands/types.ts";

export default function <Outcome extends { readonly kind: string }>(
    mapOutcomeToMessage: (outcome: Outcome) => InteractionReplyOptions,
): TOutcomeResponder<ChatInputCommandInteraction, Outcome> {
    return async (arg) => {
        await arg.interaction.reply(mapOutcomeToMessage(arg.outcome));
    };
}
