import {
    ADMIN_ACTION_ADD,
    ADMIN_ACTION_REMOVE,
    ADMIN_ACTION_OPTION_NAME,
    ADMIN_ROLE_OPTION_NAME,
} from "../../../../presentation/discord/commands/admin/constants.ts";
import type { TGuildCommandInteraction } from "../../../../presentation/discord/commands/types.ts";

export default function routeAdminLfgRole(interaction: TGuildCommandInteraction) {
    const action = interaction.options.getString(ADMIN_ACTION_OPTION_NAME, false);
    const role = interaction.options.getRole(ADMIN_ROLE_OPTION_NAME, false);

    if (action !== null && action !== ADMIN_ACTION_ADD && action !== ADMIN_ACTION_REMOVE) {
        return { kind: "INVALID_ACTION" } as const;
    }
    if (action === null && role === null) {
        return { kind: "ROLE_HELP", guildId: interaction.guildId } as const;
    }
    if (action === ADMIN_ACTION_ADD && role !== null) {
        return { kind: "ADD_ROLE", guildId: interaction.guildId, roleId: role.id } as const;
    }
    if (action === ADMIN_ACTION_REMOVE && role !== null) {
        return { kind: "REMOVE_ROLE", guildId: interaction.guildId, roleId: role.id } as const;
    }
    if ((action === ADMIN_ACTION_ADD || action === ADMIN_ACTION_REMOVE) && role === null) {
        return { kind: "MISSING_VALUE" } as const;
    }
    return { kind: "INVALID_OPTIONS" } as const;
}
