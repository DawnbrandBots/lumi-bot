import type { EUseCase } from "../../useCaseIds.ts";
import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import type { TUseCases } from "../../useCases.types.ts";

export const setLfgRolePingCooldown: TUseCases[EUseCase.ADMIN_SET_LFG_ROLE_PING_COOLDOWN] = async function (
    dependencies,
    arg,
) {
    await dependencies.repositories.admin.setLfgRolePingCooldown(arg);
    return {
        kind: EUseCaseResultKind.LFG_ROLE_PING_COOLDOWN_SET,
        value: { minutes: arg.minutes },
    };
};
