import type { TSearchKind } from "../domain/search/types.ts";
import type { EUseCase } from "./useCaseIds.ts";
import type { EUseCaseResultKind } from "./useCaseResultKinds.ts";
import type { TUseCaseResultKinds } from "./useCaseResultKinds.types.ts";
import type { TUseCaseResultPayloads } from "./useCaseResultPayloads.types.ts";
import type TResultOfKind from "./utils/TResultOfKind.ts";
import type TResultTypesFromKinds from "./utils/TResultTypesFromKinds.ts";

export type TUseCaseResultOfKind<
    Kind extends EUseCaseResultKind,
    SearchKind extends TSearchKind = TSearchKind,
> = TResultOfKind<TUseCaseResultPayloads<SearchKind>, Kind>;

export type TUseCaseResults = TResultTypesFromKinds<
    { readonly [Case in EUseCase]: TUseCaseResultKinds[Case] },
    TUseCaseResultPayloads
>;
