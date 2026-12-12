import type { ChatInputCommandInteraction, InteractionReplyOptions } from "discord.js";
import type { TOutcomePlanner } from "../../commands/types.ts";

export default function <Outcome extends { readonly kind: string }>(
    mapOutcomeToMessage: (outcome: Outcome) => InteractionReplyOptions,
): TOutcomePlanner<ChatInputCommandInteraction, Outcome> {
    return (arg) => ({ replies: [mapOutcomeToMessage(arg.outcome)] });
}
