import type { TApplicationQueries } from "../application/queries.types.ts";
import type { TApplicationRepositories } from "../application/repositories.types.ts";
import type { TApplicationUseCases } from "../application/useCases.types.ts";
import { composeServices } from "./application/services.ts";
import { composeUseCases } from "./application/useCases.ts";
import type { TBuildableFunctionMiddleware } from "./utils/buildDependentFunctionsRecord.ts";

export default function application(arg: {
    readonly queries: TApplicationQueries;
    readonly repositories: TApplicationRepositories;
    readonly useCaseMiddleware: TBuildableFunctionMiddleware;
}): {
    readonly useCases: TApplicationUseCases;
} {
    const services = composeServices(arg);
    return {
        useCases: composeUseCases({
            queries: arg.queries,
            repositories: arg.repositories,
            services,
            middleware: arg.useCaseMiddleware,
        }),
    };
}
