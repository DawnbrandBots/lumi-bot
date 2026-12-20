import { MessageFlags, type InteractionReplyOptions } from "discord.js";
import { SHOW_RESPONSE_OPTION_NAME } from "../commands/constants.ts";
import type { TSearchCommandBase } from "../commands/search/types.ts";
import type { TCommandRunHandler } from "../commands/types.ts";
import mapSearchResultToMessages from "../mappers/search.ts";

export default function runSearchCommand(
    command: TSearchCommandBase<"useCases.search.resolveSearchInput">,
): TCommandRunHandler {
    return async (dependencies, interaction) => {
        const outcome = await command(dependencies, interaction);
        const { reply, followUps } = mapSearchResultToMessages(outcome.result);
        const showResponse = interaction.options.getBoolean(SHOW_RESPONSE_OPTION_NAME, false) === true;
        const applyVisibility = (message: InteractionReplyOptions): InteractionReplyOptions =>
            showResponse ? message : { ...message, flags: [message.flags ?? [], MessageFlags.Ephemeral] };

        await interaction.reply(applyVisibility(reply));
        for (const followUp of followUps ?? []) {
            await interaction.followUp(applyVisibility(followUp));
        }
    };
}
