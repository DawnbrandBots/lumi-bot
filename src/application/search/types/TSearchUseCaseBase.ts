import type { Paths, PickDeep } from "type-fest";
import type TSearchUseCaseDependencies from "./TSearchUseCaseDependencies.ts";
import type { TSearchUseCaseArgs, TSearchUseCases } from "../useCases.types.ts";

type TSearchUseCaseBase<
    Name extends keyof TSearchUseCases,
    DependencyPaths extends Paths<TSearchUseCaseDependencies>,
> = (
    dependencies: PickDeep<TSearchUseCaseDependencies, DependencyPaths>,
    arg: TSearchUseCaseArgs[Name],
) => ReturnType<TSearchUseCases[Name]>;

export default TSearchUseCaseBase;
