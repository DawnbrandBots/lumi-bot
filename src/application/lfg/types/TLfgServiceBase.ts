import type { Paths, PickDeep } from "type-fest";
import type TLfgDependencies from "./TLfgDependencies.ts";
import type TLfgServices from "./TLfgServices.ts";

type TLfgServiceBase<Name extends keyof TLfgServices, DependencyPaths extends Paths<TLfgDependencies>> = (
    dependencies: PickDeep<TLfgDependencies, DependencyPaths>,
    arg: Parameters<TLfgServices[Name]>[0],
) => ReturnType<TLfgServices[Name]>;

export default TLfgServiceBase;
