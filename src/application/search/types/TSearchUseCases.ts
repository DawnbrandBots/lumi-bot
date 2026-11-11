import type { TSearchIndexEntry } from "../../../domain/search/types.ts";
import type { MaybePromise } from "../../../utils/types.ts";
import type TSearchResult from "./TSearchResult.ts";
import type TSearchUseCaseArgs from "./TSearchUseCaseArgs.ts";

type TSearchUseCases = {
    readonly resolveSearchInput: (arg: TSearchUseCaseArgs["resolveSearchInput"]) => Promise<TSearchResult>;
    readonly suggestSearchResults: (
        arg: TSearchUseCaseArgs["suggestSearchResults"],
    ) => MaybePromise<readonly TSearchIndexEntry[]>;
};

export default TSearchUseCases;
