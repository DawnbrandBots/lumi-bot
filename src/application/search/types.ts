import type { EUseCase } from "../useCaseIds.ts";
import type { TUseCaseResultKinds } from "../useCaseResultKinds.types.ts";
import type { TUseCaseResultOfKind } from "../useCaseResults.types.ts";
import type TOperationBase from "../utils/TOperationBase.ts";
import type { Paths } from "type-fest";
import type { TSearchEntity, TSearchIndexEntry, TSearchKind } from "../../domain/search/types.ts";
import type { TApplicationQueries } from "../queries.types.ts";
import type { TSearchUseCases } from "./useCases.types.ts";

export type TSearchUseCaseDependencies = {
    readonly queries: TApplicationQueries;
};

export type TSearchUseCaseBase<
    Name extends keyof TSearchUseCases,
    DependencyPaths extends Paths<TSearchUseCaseDependencies>,
> = TOperationBase<TSearchUseCaseDependencies, TSearchUseCases[Name], DependencyPaths>;

export type TSearchSuccessValue<Kind extends TSearchKind> = {
    readonly kind: Kind;
    readonly entity: TSearchEntity<Kind>;
    readonly searchItem: TSearchIndexEntry<Kind>;
};

export type TSearchResult<Kind extends TSearchKind = TSearchKind> = TUseCaseResultOfKind<
    TUseCaseResultKinds[EUseCase.SEARCH_RESOLVE_SEARCH_INPUT],
    Kind
>;
