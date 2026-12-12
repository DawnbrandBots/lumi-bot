import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import { type TSearchUseCaseBase } from "../types.ts";

export const suggestSearchResults: TSearchUseCaseBase<
    "suggestSearchResults",
    "queries.search.getSearchIndexEntries"
> = async (dependencies, arg) => ({
    kind: EUseCaseResultKind.SEARCH_SUGGESTIONS,
    value: await dependencies.queries.search.getSearchIndexEntries(arg),
});
