import type { TSearchIndexEntry } from "../../../../domain/search/types.ts";
import type TSearchResult from "../result.ts";

type TSearchUseCaseResults = {
    resolveSearchInput: TSearchResult;
    suggestSearchResults: readonly TSearchIndexEntry[];
};

export default TSearchUseCaseResults;
