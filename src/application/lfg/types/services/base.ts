import type { Paths } from "type-fest";
import type TOperationBase from "../../../utils/TOperationBase.ts";
import type TLfgDependencies from "../TLfgDependencies.ts";
import type TLfgServices from "../services.ts";

type TLfgServiceBase<Name extends keyof TLfgServices, DependencyPaths extends Paths<TLfgDependencies>> = TOperationBase<
    TLfgDependencies,
    TLfgServices[Name],
    DependencyPaths
>;

export default TLfgServiceBase;
