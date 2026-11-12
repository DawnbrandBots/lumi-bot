import type { Paths } from "type-fest";
import type TOperationBase from "../../../utils/TOperationBase.ts";
import type TLfgDependencies from "../TLfgDependencies.ts";
import type { TLfgUseCases } from "../../useCases.types.ts";

type TLfgUseCaseBase<Name extends keyof TLfgUseCases, DependencyPaths extends Paths<TLfgDependencies>> = TOperationBase<
    TLfgDependencies,
    TLfgUseCases[Name],
    DependencyPaths
>;

export default TLfgUseCaseBase;
