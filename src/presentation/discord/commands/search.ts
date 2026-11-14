import { SHOW_RESPONSE_OPTION_NAME } from "./constants.ts";
import { SEARCH_TERMS_OPTION_NAME } from "./search/constants.ts";
import ESearchCommandResultKind from "./search/resultKinds.ts";
import type { TSearchCommandBase } from "./search/types.ts";

export const search: TSearchCommandBase<"useCases.search.resolveSearchInput"> = async function (arg, interaction) {
    const input = interaction.options.getString(SEARCH_TERMS_OPTION_NAME, true);
    const showResponse = interaction.options.getBoolean(SHOW_RESPONSE_OPTION_NAME, false);
    const result = await arg.useCases.search.resolveSearchInput(input);
    return { kind: ESearchCommandResultKind.APPLICATION_RESULT, result, showResponse: showResponse === true };
};
