import type { TResponsePlan } from "../responders/responsePlan.ts";
import mapSearchResultToMessages from "../mappers/search/mapSearchResultToMessages.ts";
import { SHOW_RESPONSE_OPTION_NAME } from "./constants.ts";
import { SEARCH_TERMS_OPTION_NAME } from "./search/constants.ts";
import type { TSearchCommandBase } from "./search/types.ts";

export const search: TSearchCommandBase<"useCases.search.resolveSearchInput"> = async function (
    arg,
    interaction,
): Promise<TResponsePlan> {
    const input = interaction.options.getString(SEARCH_TERMS_OPTION_NAME, true);
    const showResponse = interaction.options.getBoolean(SHOW_RESPONSE_OPTION_NAME, false);
    const result = await arg.useCases.search.resolveSearchInput(input);
    const messages = mapSearchResultToMessages(result);
    const visibility = showResponse ? "public" : "private";
    return {
        reply: { message: messages.reply, visibility },
        followUps: messages.followUps?.map((message) => ({ message, visibility })),
    };
};
