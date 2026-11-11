import type { Paths, PickDeep } from "type-fest";
import type TLfgDependencies from "./TLfgDependencies.ts";
import type { TLfgUseCaseArgs, TLfgUseCases } from "../useCases.types.ts";

type TLfgUseCaseBase<Name extends keyof TLfgUseCases, DependencyPaths extends Paths<TLfgDependencies>> = (
    dependencies: PickDeep<TLfgDependencies, DependencyPaths>,
    arg: TLfgUseCaseArgs[Name],
) => ReturnType<TLfgUseCases[Name]>;

export default TLfgUseCaseBase;
