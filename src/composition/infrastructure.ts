import type { EntityManager } from "@mikro-orm/sqlite";
import type { TSearchIndexEntry } from "../domain/search/types.ts";
import type { ISearchEngine } from "../infrastructure/search/types.ts";
import composeDiscord from "./infrastructure/composeDiscord.ts";
import getWithinTransaction from "./infrastructure/mikroOrm/withinTransaction.ts";
import { composeQueries } from "./infrastructure/queries.ts";
import { composeRepositories } from "./infrastructure/repositories.ts";
import type { TBuildableFunctionMiddleware } from "./utils/buildDependentFunctionsRecord.ts";

export function composeInfrastructure(arg: {
    readonly em: EntityManager;
    readonly searchEngine: ISearchEngine<TSearchIndexEntry>;
    readonly discordClient: Parameters<typeof composeDiscord>[0];
}): {
    readonly queries: ReturnType<typeof composeQueries>;
    readonly repositories: ReturnType<typeof composeRepositories>;
    readonly discord: ReturnType<typeof composeDiscord>;
    readonly withinTransaction: TBuildableFunctionMiddleware;
} {
    return {
        queries: composeQueries(arg),
        repositories: composeRepositories(arg),
        discord: composeDiscord(arg.discordClient),
        withinTransaction: getWithinTransaction(arg.em),
    };
}
