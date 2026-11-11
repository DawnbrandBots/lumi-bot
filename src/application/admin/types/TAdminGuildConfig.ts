import type TAdminLfgRoleConfig from "./TAdminLfgRoleConfig.ts";

type TAdminGuildConfig = {
    readonly lfgChannel: string | null;
    readonly lfgRolePingCooldownMinutes: number | null;
    readonly lfgRoles: readonly TAdminLfgRoleConfig[];
};

export default TAdminGuildConfig;
