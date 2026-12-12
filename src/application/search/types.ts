import type { EUseCase } from "../useCaseIds.ts";
import type { TUseCaseResultKinds } from "../useCaseResultKinds.types.ts";
import type { TUseCaseResultOfKind } from "../useCaseResults.types.ts";
import type { TSearchEntity, TSearchIndexEntry, TSearchKind } from "../../domain/search/types.ts";
import type { TApplicationQueries } from "../queries.types.ts";

export type TSearchUseCaseDependencies = {
    readonly queries: TApplicationQueries;
};

export type TSearchSuccessValue<Kind extends TSearchKind> = {
    readonly kind: Kind;
    readonly entity: TSearchEntity<Kind>;
    readonly searchItem: TSearchIndexEntry<Kind>;
};

export type TSearchResult<Kind extends TSearchKind = TSearchKind> = TUseCaseResultOfKind<
    TUseCaseResultKinds[EUseCase.SEARCH_RESOLVE_SEARCH_INPUT],
    Kind
>;
