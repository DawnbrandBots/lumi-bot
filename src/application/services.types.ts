import type { TApplicationDependencies } from "./dependencies.types.ts";
import type { TServiceDependencyPaths } from "./serviceDependencies.types.ts";
import type { EService } from "./serviceIds.ts";
import type { TServiceSignature } from "./serviceSignatures.types.ts";
import type TOperationBase from "./utils/TOperationBase.ts";

export type TServices = {
    readonly [Id in EService]: TOperationBase<
        TApplicationDependencies,
        TServiceSignature<Id>,
        TServiceDependencyPaths[Id]
    >;
};
