import { EAdminCommandResultKind } from "../outcome.types.ts";
import {
    ADMIN_ACTION_ADD,
    ADMIN_ACTION_OPTION_NAME,
    ADMIN_ACTION_REMOVE,
    ADMIN_ROLE_OPTION_NAME,
} from "../constants.ts";
import type { TAdminCommandBase } from "../types.ts";

export const lfgRole: TAdminCommandBase<
    "useCases.admin.addLfgRole" | "useCases.admin.getGuildConfig" | "useCases.admin.removeLfgRole",
    "role"
> = async function (arg, input) {
    const action = input.options[ADMIN_ACTION_OPTION_NAME];
    const role = input.options[ADMIN_ROLE_OPTION_NAME];

    if (action !== null && action !== ADMIN_ACTION_ADD && action !== ADMIN_ACTION_REMOVE) {
        return { kind: EAdminCommandResultKind.INVALID_ACTION, actions: [ADMIN_ACTION_ADD, ADMIN_ACTION_REMOVE] };
    }

    if (action === null && !role) {
        const configResult = await arg.useCases.admin.getGuildConfig({ guildId: input.interaction.guildId });
        return {
            kind: EAdminCommandResultKind.ROLE_HELP,
            roles: configResult.value?.lfgRoles.map((lfgRole) => lfgRole.role) ?? [],
        };
    }

    if (action === ADMIN_ACTION_ADD && role) {
        return {
            kind: EAdminCommandResultKind.APPLICATION_RESULT,
            result: await arg.useCases.admin.addLfgRole({ guildId: input.interaction.guildId, roleId: role.id }),
        };
    }

    if (action === ADMIN_ACTION_REMOVE && role) {
        return {
            kind: EAdminCommandResultKind.APPLICATION_RESULT,
            result: await arg.useCases.admin.removeLfgRole({ guildId: input.interaction.guildId, roleId: role.id }),
        };
    }

    if ((action === ADMIN_ACTION_ADD || action === ADMIN_ACTION_REMOVE) && !role) {
        return { kind: EAdminCommandResultKind.MISSING_VALUE, value: "role" };
    }

    return { kind: EAdminCommandResultKind.INVALID_OPTIONS };
};
