import type { EntityManager, FilterQuery } from "@mikro-orm/sqlite";
import type { TSearchKind } from "../../../../../domain/search/types.ts";
import type { ISearchConfigs } from "../getGameDataEntityForSearchResult.ts";
import type { TSearchOrmEntity } from "../types.ts";

export default function getFromEntityManager<Kind extends TSearchKind>(arg: {
    em: EntityManager;
    config: ISearchConfigs[Kind];
    query: FilterQuery<TSearchOrmEntity<Kind>>;
}): Promise<TSearchOrmEntity<Kind> | null> {
    return arg.em.findOne(arg.config.class, arg.query, {
        populate: (arg.config.populate ?? ["*"]) as never,
    });
}
