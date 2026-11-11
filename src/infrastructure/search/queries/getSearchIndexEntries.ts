import type { TSearchQueries } from "../../../application/search/queries.types.ts";
import type { TSearchEngineQueryFunction } from "./types.ts";

export const getSearchIndexEntries: TSearchEngineQueryFunction<TSearchQueries["getSearchIndexEntries"]> = (
    arg,
    { input, limit },
) => arg.searchEngine.search(input, limit);
