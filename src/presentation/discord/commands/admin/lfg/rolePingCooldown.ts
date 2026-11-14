import { EAdminCommandResultKind } from "../outcome.types.ts";
import {
    ADMIN_ACTION_CLEAR,
    ADMIN_ACTION_OPTION_NAME,
    ADMIN_ACTION_SET,
    ADMIN_MINUTES_OPTION_NAME,
} from "../constants.ts";
import type { TAdminCommandBase } from "../types.ts";

export const lfgRolePingCooldown: TAdminCommandBase<
    | "useCases.admin.clearLfgRolePingCooldown"
    | "useCases.admin.getGuildConfig"
    | "useCases.admin.setLfgRolePingCooldown",
    "guildId" | "options.getString" | "options.getInteger"
> = async function (arg, interaction) {
    const action = interaction.options.getString(ADMIN_ACTION_OPTION_NAME, false);
    const minutes = interaction.options.getInteger(ADMIN_MINUTES_OPTION_NAME, false);

    if (action !== null && action !== ADMIN_ACTION_SET && action !== ADMIN_ACTION_CLEAR) {
        return { kind: EAdminCommandResultKind.INVALID_ACTION, actions: [ADMIN_ACTION_SET, ADMIN_ACTION_CLEAR] };
    }

    if (action === null && minutes === null) {
        const configResult = await arg.useCases.admin.getGuildConfig({ guildId: interaction.guildId });
        return { kind: EAdminCommandResultKind.COOLDOWN_HELP, minutes: configResult.value?.lfgRolePingCooldownMinutes };
    }

    if (action === ADMIN_ACTION_SET && minutes !== null) {
        return {
            kind: EAdminCommandResultKind.APPLICATION_RESULT,
            result: await arg.useCases.admin.setLfgRolePingCooldown({ guildId: interaction.guildId, minutes }),
        };
    }

    if (action === ADMIN_ACTION_CLEAR && minutes === null) {
        return {
            kind: EAdminCommandResultKind.APPLICATION_RESULT,
            result: await arg.useCases.admin.clearLfgRolePingCooldown({ guildId: interaction.guildId }),
        };
    }

    if (action === ADMIN_ACTION_SET && minutes === null) {
        return { kind: EAdminCommandResultKind.MISSING_VALUE, value: "minutes" };
    }

    return { kind: EAdminCommandResultKind.INVALID_OPTIONS };
};
