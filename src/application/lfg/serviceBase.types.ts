import type { Paths } from "type-fest";
import type { EService } from "../serviceIds.ts";
import type { TServiceSignature } from "../serviceSignatures.types.ts";
import type TOperationBase from "../utils/TOperationBase.ts";
import type { TLfgDependencies } from "./types.ts";

export type TLfgServiceBase<Id extends EService, DependencyPaths extends Paths<TLfgDependencies>> = TOperationBase<
    TLfgDependencies,
    TServiceSignature<Id>,
    DependencyPaths
>;
