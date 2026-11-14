import type { LfgStatusGuildConfig } from "../types/status.ts";
import { LFG_NOT_CONFIGURED_DESCRIPTION } from "../status.constants.ts";
import formatLfgRoleStatus from "./formatLfgRoles/formatLfgRoleStatus.ts";

export default function formatLfgRoles(guildConfig?: LfgStatusGuildConfig | null) {
    const lfgRoles = guildConfig?.lfgRoles ? Array.from(guildConfig.lfgRoles) : [];
    if (lfgRoles.length === 0) {
        return LFG_NOT_CONFIGURED_DESCRIPTION;
    }

    const cooldownMs = (guildConfig?.lfgRolePingCooldownMinutes ?? 0) * 60 * 1000;
    const now = new Date();
    return lfgRoles.map((lfgRole) => formatLfgRoleStatus({ lfgRole, cooldownMs, now }));
}
