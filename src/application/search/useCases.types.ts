import type { TUseCaseIdsByFeature } from "../useCaseIds.ts";
import type { TUseCasesByName } from "../useCaseSignatures.types.ts";
import type { ReadonlyDeep } from "type-fest";
import type { TSearchIndexEntry } from "../../domain/search/types.ts";
import type { ESearchResultKind, TSearchResult } from "./types.ts";

type TSearchUseCaseResults = {
    resolveSearchInput: TSearchResult;
    suggestSearchResults: ReadonlyDeep<{ kind: ESearchResultKind.SUGGESTIONS; value: readonly TSearchIndexEntry[] }>;
};

export type TSearchUseCases = TUseCasesByName<TUseCaseIdsByFeature["search"], TSearchUseCaseResults>;
export default TSearchUseCases;
