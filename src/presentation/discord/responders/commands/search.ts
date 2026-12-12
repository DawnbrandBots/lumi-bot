import { MessageFlags, type ChatInputCommandInteraction, type InteractionReplyOptions } from "discord.js";
import type { TSearchCommandOutcome } from "../../commands/search/types.ts";
import type { TOutcomeResponder } from "../../commands/types.ts";
import mapSearchResultToMessages from "../../mappers/search.ts";

export default async function search(
    arg: Parameters<TOutcomeResponder<ChatInputCommandInteraction, TSearchCommandOutcome>>[0],
): Promise<void> {
    const { reply, followUps } = mapSearchResultToMessages(arg.outcome.result);
    const applyVisibility = (message: InteractionReplyOptions): InteractionReplyOptions =>
        arg.outcome.showResponse ? message : { ...message, flags: [message.flags ?? [], MessageFlags.Ephemeral] };

    await arg.interaction.reply(applyVisibility(reply));
    for (const followUp of followUps ?? []) {
        await arg.interaction.followUp(applyVisibility(followUp));
    }
}
