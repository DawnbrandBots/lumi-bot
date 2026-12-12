import type { EUseCase } from "../../useCaseIds.ts";
import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import type { TUseCases } from "../../useCases.types.ts";

export const clearLfgRolePingCooldown: TUseCases[EUseCase.ADMIN_CLEAR_LFG_ROLE_PING_COOLDOWN] = async function (
    dependencies,
    arg,
) {
    await dependencies.repositories.admin.clearLfgRolePingCooldown(arg);
    return { kind: EUseCaseResultKind.LFG_ROLE_PING_COOLDOWN_CLEARED };
};
