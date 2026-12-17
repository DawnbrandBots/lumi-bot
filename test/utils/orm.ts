import type { MikroORM } from "@mikro-orm/sqlite";
import { initOrm } from "../../src/infrastructure/persistence/mikroOrm/orm.ts";
import { staticGameDataMikroOrmConfig } from "../mikro-orm.test.config.ts";

export function initTestGameOrm(): Promise<MikroORM> {
    return initOrm(staticGameDataMikroOrmConfig);
}
