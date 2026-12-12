import type { MaybePromise } from "../utils/types.ts";
import type { TServiceArgs } from "./serviceArgs.types.ts";
import type { EService } from "./serviceIds.ts";
import type { TServiceResults } from "./serviceResults.types.ts";

export type TServiceSignature<Id extends EService> = (arg: TServiceArgs[Id]) => MaybePromise<TServiceResults[Id]>;

export type TServicesByName<Ids extends Readonly<Record<string, EService>>> = {
    readonly [Name in keyof Ids]: TServiceSignature<Ids[Name]>;
};
