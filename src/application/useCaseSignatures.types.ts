import type { TUseCaseResults } from "./useCaseResults.types.ts";
import type { MaybePromise } from "../utils/types.ts";
import type { TUseCaseArgs } from "./useCaseArgs.types.ts";
import type { EUseCase } from "./useCaseIds.ts";

export type TUseCasesByName<Ids extends Readonly<Record<string, EUseCase>>> = {
    readonly [Name in keyof Ids]: (arg: TUseCaseArgs[Ids[Name]]) => MaybePromise<TUseCaseResults[Ids[Name]]>;
};
