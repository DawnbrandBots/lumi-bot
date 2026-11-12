import type { Paths } from "type-fest";
import type TOperationBase from "../../../utils/TOperationBase.ts";
import type { TAdminUseCases } from "../../useCases.types.ts";
import type TAdminUseCaseDependencies from "./dependencies.ts";

type TAdminUseCaseBase<
    Name extends keyof TAdminUseCases,
    DependencyPaths extends Paths<TAdminUseCaseDependencies>,
> = TOperationBase<TAdminUseCaseDependencies, TAdminUseCases[Name], DependencyPaths>;

export default TAdminUseCaseBase;
