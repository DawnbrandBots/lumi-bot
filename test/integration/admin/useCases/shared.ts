import { MikroORM } from "@mikro-orm/sqlite";
import { afterEach, beforeEach } from "vitest";
import type { TAdminUseCases } from "../../../../src/application/admin/useCases.types.ts";
import { composeApplication } from "../../../../src/composition/application.ts";
import { composeInfrastructure } from "../../../../src/composition/infrastructure.ts";
import { GuildConfig } from "../../../../src/infrastructure/persistence/mikroOrm/models/admin/config.ts";
import { GuildConfigLfgRole } from "../../../../src/infrastructure/persistence/mikroOrm/models/admin/configLfgRole.ts";
import { migrationMikroOrmConfig } from "../../../mikro-orm.test.config.ts";
import { UNUSED_DISCORD_CLIENT } from "../../../utils/discord.ts";
import getSameConfigInMemory from "../../../utils/getSameConfigInMemory.ts";
import { EMPTY_SEARCH_ENGINE } from "../../../utils/searchEngine.ts";

export const GUILD_ID = "guild-1";
export const CHANNEL_ID = "channel-1";
export const ROLE_ID = "role-1";
export const ROLE_LAST_PINGED_AT = new Date("2026-06-16T10:00:00.000Z");

export const GUILD_ARG = { guildId: GUILD_ID };
export const LFG_CHANNEL_ARG = { ...GUILD_ARG, channelId: CHANNEL_ID };
export const LFG_ROLE_ARG = { ...GUILD_ARG, roleId: ROLE_ID };
export const LFG_ROLE_PING_COOLDOWN_ARG = { ...GUILD_ARG, minutes: 45 };

const config = getSameConfigInMemory(migrationMikroOrmConfig);

export function useAdminUseCases() {
    let orm: MikroORM;
    let useCases: TAdminUseCases;

    beforeEach(async () => {
        orm = await MikroORM.init(config);
        await orm.schema.create();
        const em = orm.em.fork({ useContext: true });
        const { queries, repositories, discord, withinTransaction } = composeInfrastructure({
            em,
            searchEngine: EMPTY_SEARCH_ENGINE,
            discordClient: UNUSED_DISCORD_CLIENT,
        });
        useCases = composeApplication({
            queries,
            repositories,
            discord,
            useCaseMiddleware: withinTransaction,
        }).useCases.admin;
    });

    afterEach(async () => {
        await orm.close(true);
    });

    return {
        get useCases() {
            return useCases;
        },
        getStoredConfig: (): Promise<GuildConfig | null> => orm.em.fork().findOne(GuildConfig, { guild: GUILD_ID }),
        seedRoleLastPingedAt: () =>
            orm.em
                .fork()
                .nativeUpdate(
                    GuildConfigLfgRole,
                    { role: ROLE_ID, guildConfig: { guild: GUILD_ID } },
                    { lastPingedAt: ROLE_LAST_PINGED_AT.toISOString() },
                ),
        getStoredRoles: (): Promise<GuildConfigLfgRole[]> =>
            orm.em.fork().find(GuildConfigLfgRole, { guildConfig: { guild: GUILD_ID } }, { orderBy: { role: "asc" } }),
    };
}
