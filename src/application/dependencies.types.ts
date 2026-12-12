import type { TDiscord } from "./discord/types.ts";
import type { TLfgServices } from "./lfg/services.types.ts";
import type { TApplicationQueries } from "./queries.types.ts";
import type { TApplicationRepositories } from "./repositories.types.ts";

export type TApplicationDependencies = {
    readonly discord: TDiscord;
    readonly queries: TApplicationQueries;
    readonly repositories: TApplicationRepositories;
    readonly services: TLfgServices;
};
