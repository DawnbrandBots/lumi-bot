import type { ReadonlyDeep } from "type-fest";
import type { TSearchIndexEntry } from "../../domain/search/types.ts";
import type { MaybePromise } from "../../utils/types.ts";
import type { ESearchResultKind, TSearchResult } from "./types.ts";

export type TSearchUseCaseArgs = {
    readonly resolveSearchInput: string;
    readonly suggestSearchResults: {
        readonly input: string;
        readonly limit?: number;
    };
};

export type TSearchUseCases = {
    readonly resolveSearchInput: (arg: TSearchUseCaseArgs["resolveSearchInput"]) => Promise<TSearchResult>;
    readonly suggestSearchResults: (
        arg: TSearchUseCaseArgs["suggestSearchResults"],
    ) => MaybePromise<ReadonlyDeep<{ kind: ESearchResultKind.SUGGESTIONS; value: readonly TSearchIndexEntry[] }>>;
};
export default TSearchUseCases;
