import type { TApplicationQueries } from "../../../queries.types.ts";

type TSearchUseCaseDependencies = {
    readonly queries: TApplicationQueries;
};

export default TSearchUseCaseDependencies;
