import type { ESearchResultKind } from "../../../../../application/search/types.ts";
import type { TSearchUseCases } from "../../../../../application/search/useCases.types.ts";

export type TSearchMapperResult = Awaited<ReturnType<TSearchUseCases["resolveSearchInput"]>>;
export type TSearchMapperResultOfKind<Kind extends ESearchResultKind> = Extract<TSearchMapperResult, { kind: Kind }>;
