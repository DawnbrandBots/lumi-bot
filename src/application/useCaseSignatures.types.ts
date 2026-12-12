import type { MaybePromise } from "../utils/types.ts";
import type { TUseCaseArgs } from "./useCaseArgs.types.ts";
import type { EUseCase } from "./useCaseIds.ts";

export type TUseCasesByName<
    Ids extends Readonly<Record<string, EUseCase>>,
    Results extends Record<keyof Ids, unknown>,
> = {
    readonly [Name in keyof Ids]: (arg: TUseCaseArgs[Ids[Name]]) => MaybePromise<Results[Name]>;
};
