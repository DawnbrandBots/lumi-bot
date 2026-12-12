import type { EUseCase } from "../../useCaseIds.ts";
import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import { ADMIN_LFG_ROLE_LIMIT } from "../constants.ts";
import type { TUseCases } from "../../useCases.types.ts";

export const addLfgRole: TUseCases[EUseCase.ADMIN_ADD_LFG_ROLE] = async function (dependencies, arg) {
    if (arg.roleId === arg.guildId) {
        return { kind: EUseCaseResultKind.LFG_ROLE_CANNOT_BE_EVERYONE };
    }
    const roles = await dependencies.repositories.admin.listLfgRoles({ guildId: arg.guildId });
    if (roles.some((lfgRole) => lfgRole.role === arg.roleId)) {
        return { kind: EUseCaseResultKind.LFG_ROLE_ALREADY_EXISTS, value: { role: arg.roleId } };
    }
    if (roles.length >= ADMIN_LFG_ROLE_LIMIT) {
        return { kind: EUseCaseResultKind.LFG_ROLE_LIMIT_REACHED };
    }
    await dependencies.repositories.admin.addLfgRole(arg);
    return {
        kind: EUseCaseResultKind.LFG_ROLE_ADDED,
        value: { role: arg.roleId },
    };
};
