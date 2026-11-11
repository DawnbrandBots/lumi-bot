import type { Paths, PickDeep } from "type-fest";
import type { TAdminUseCaseArgs, TAdminUseCases } from "../useCases.types.ts";
import type TAdminUseCaseDependencies from "./TAdminUseCaseDependencies.ts";

type TAdminUseCaseBase<Name extends keyof TAdminUseCases, DependencyPaths extends Paths<TAdminUseCaseDependencies>> = (
    dependencies: PickDeep<TAdminUseCaseDependencies, DependencyPaths>,
    arg: TAdminUseCaseArgs[Name],
) => ReturnType<TAdminUseCases[Name]>;

export default TAdminUseCaseBase;
