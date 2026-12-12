import { MessageFlags, type InteractionReplyOptions } from "discord.js";
import type { TSearchCommandBase } from "../commands/search/types.ts";
import type { TParsedCommandRunHandler } from "../commands/types.ts";
import mapSearchResultToMessages from "../mappers/search.ts";

export default function runSearchCommand(
    command: TSearchCommandBase<"useCases.search.resolveSearchInput">,
): TParsedCommandRunHandler<Parameters<typeof command>[1]["interaction"], Parameters<typeof command>[1]["options"]> {
    return async (dependencies, input) => {
        const outcome = await command(dependencies, input);
        const { reply, followUps } = mapSearchResultToMessages(outcome.result);
        const applyVisibility = (message: InteractionReplyOptions): InteractionReplyOptions =>
            outcome.showResponse ? message : { ...message, flags: [message.flags ?? [], MessageFlags.Ephemeral] };

        await input.interaction.reply(applyVisibility(reply));
        for (const followUp of followUps ?? []) {
            await input.interaction.followUp(applyVisibility(followUp));
        }
    };
}
