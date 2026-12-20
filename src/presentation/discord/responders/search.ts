import { type InteractionReplyOptions } from "discord.js";
import { SHOW_RESPONSE_OPTION_NAME } from "../commands/constants.ts";
import type { TSearchCommandBase } from "../commands/search/types.ts";
import type { TCommandRunHandler } from "../commands/types.ts";
import mapSearchResultToMessages from "../mappers/search.ts";
import withEphemeralReply from "../utils/withEphemeralReply.ts";

export default function search(command: TSearchCommandBase<"useCases.search.resolveSearchInput">): TCommandRunHandler {
    return async (dependencies, interaction) => {
        const commandResult = await command(dependencies, interaction);
        const { reply, followUps } = mapSearchResultToMessages(commandResult);
        const showResponse = interaction.options.getBoolean(SHOW_RESPONSE_OPTION_NAME, false) === true;
        const applyVisibility = (message: InteractionReplyOptions): InteractionReplyOptions =>
            showResponse ? message : withEphemeralReply(message);

        return [applyVisibility(reply), ...(followUps ?? []).map(applyVisibility)];
    };
}
