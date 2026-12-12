import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import { type TAdminUseCaseBase } from "../types.ts";

export const clearLfgRolePingCooldown: TAdminUseCaseBase<
    "clearLfgRolePingCooldown",
    "repositories.admin.clearLfgRolePingCooldown"
> = async function (dependencies, arg) {
    await dependencies.repositories.admin.clearLfgRolePingCooldown(arg);
    return { kind: EUseCaseResultKind.LFG_ROLE_PING_COOLDOWN_CLEARED };
};
