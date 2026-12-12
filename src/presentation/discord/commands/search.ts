import { SHOW_RESPONSE_OPTION_NAME } from "./constants.ts";
import { SEARCH_TERMS_OPTION_NAME } from "./search/constants.ts";
import { ESearchCommandResultKind, type TSearchCommandBase } from "./search/types.ts";

export const search: TSearchCommandBase<"useCases.search.resolveSearchInput"> = async (arg, input) => {
    const terms = input.options[SEARCH_TERMS_OPTION_NAME];
    const showResponse = input.options[SHOW_RESPONSE_OPTION_NAME] === true;
    return {
        kind: ESearchCommandResultKind.APPLICATION_RESULT,
        result: await arg.useCases.search.resolveSearchInput(terms),
        showResponse,
    };
};
