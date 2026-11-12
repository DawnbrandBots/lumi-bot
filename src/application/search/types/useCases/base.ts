import type { Paths } from "type-fest";
import type TOperationBase from "../../../utils/TOperationBase.ts";
import type TSearchUseCaseDependencies from "./dependencies.ts";
import type { TSearchUseCases } from "../../useCases.types.ts";

type TSearchUseCaseBase<
    Name extends keyof TSearchUseCases,
    DependencyPaths extends Paths<TSearchUseCaseDependencies>,
> = TOperationBase<TSearchUseCaseDependencies, TSearchUseCases[Name], DependencyPaths>;

export default TSearchUseCaseBase;
