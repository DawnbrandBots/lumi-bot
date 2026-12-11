import { ESearchResultKind, type TSearchUseCaseBase } from "../types.ts";

export const suggestSearchResults: TSearchUseCaseBase<
    "suggestSearchResults",
    "queries.search.getSearchIndexEntries"
> = async (dependencies, arg) => ({
    kind: ESearchResultKind.SUGGESTIONS,
    value: await dependencies.queries.search.getSearchIndexEntries(arg),
});
