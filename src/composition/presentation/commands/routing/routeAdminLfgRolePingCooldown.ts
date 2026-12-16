import {
    ADMIN_ACTION_SET,
    ADMIN_ACTION_CLEAR,
    ADMIN_ACTION_OPTION_NAME,
    ADMIN_MINUTES_OPTION_NAME,
} from "../../../../presentation/discord/commands/admin/constants.ts";
import type { TGuildCommandInteraction } from "../../../../presentation/discord/commands/types.ts";

export default function routeAdminLfgRolePingCooldown(interaction: TGuildCommandInteraction) {
    const action = interaction.options.getString(ADMIN_ACTION_OPTION_NAME, false);
    const minutes = interaction.options.getInteger(ADMIN_MINUTES_OPTION_NAME, false);

    if (action !== null && action !== ADMIN_ACTION_SET && action !== ADMIN_ACTION_CLEAR) {
        return { kind: "INVALID_ACTION" } as const;
    }
    if (action === null && minutes === null) {
        return { kind: "COOLDOWN_HELP", guildId: interaction.guildId } as const;
    }
    if (action === ADMIN_ACTION_SET && minutes !== null) {
        return { kind: "SET_COOLDOWN", guildId: interaction.guildId, minutes } as const;
    }
    if (action === ADMIN_ACTION_CLEAR && minutes === null) {
        return { kind: "CLEAR_COOLDOWN", guildId: interaction.guildId } as const;
    }
    if (action === ADMIN_ACTION_SET && minutes === null) {
        return { kind: "MISSING_VALUE" } as const;
    }
    return { kind: "INVALID_OPTIONS" } as const;
}
