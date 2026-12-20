import { SEARCH_TERMS_OPTION_NAME } from "./search/constants.ts";
import { type TSearchCommandBase } from "./search/types.ts";

export const search: TSearchCommandBase<"useCases.search.resolveSearchInput"> = (arg, interaction) => {
    const input = interaction.options.getString(SEARCH_TERMS_OPTION_NAME, true);
    return arg.useCases.search.resolveSearchInput(input);
};
