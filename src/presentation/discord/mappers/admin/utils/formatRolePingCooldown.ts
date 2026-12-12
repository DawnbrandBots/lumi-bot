import type { TAdminGuildConfig } from "../../../../../application/admin/types.ts";

const LFG_NOT_CONFIGURED_DESCRIPTION = "Not configured";

export default function formatRolePingCooldown(
    cooldown: TAdminGuildConfig["lfgRolePingCooldownMinutes"] | null | undefined,
): string {
    return cooldown != null ? `${cooldown} minutes` : LFG_NOT_CONFIGURED_DESCRIPTION;
}
