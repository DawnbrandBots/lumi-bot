import type { TApplicationDependencies } from "./dependencies.types.ts";
import type { TUseCaseDependencyPaths } from "./useCaseDependencies.types.ts";
import type { EUseCase } from "./useCaseIds.ts";
import type { TUseCaseSignature } from "./useCaseSignatures.types.ts";
import type TOperationBase from "./utils/TOperationBase.ts";
import type { TAdminUseCases } from "./admin/useCases.types.ts";
import type { TLfgUseCases } from "./lfg/useCases.types.ts";
import type { TSearchUseCases } from "./search/useCases.types.ts";

// TODO: leave files with single types like this?
// TODO: also is this the right layer for it?
export type TApplicationUseCases = {
    readonly admin: TAdminUseCases;
    readonly lfg: TLfgUseCases;
    readonly search: TSearchUseCases;
};

export type TUseCases = {
    readonly [Id in EUseCase]: TOperationBase<
        TApplicationDependencies,
        TUseCaseSignature<Id>,
        TUseCaseDependencyPaths[Id]
    >;
};
