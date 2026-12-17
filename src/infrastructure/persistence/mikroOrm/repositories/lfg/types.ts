import type { EntityManager } from "@mikro-orm/sqlite";

type TLfgRepositoryContext = {
    readonly em: EntityManager;
};

export type TLfgRepositoryFunction<Function extends (...args: never[]) => unknown> = (
    context: TLfgRepositoryContext,
    arg: Parameters<Function>[0],
) => ReturnType<Function>;
