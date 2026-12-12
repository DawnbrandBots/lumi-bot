import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import { type TAdminUseCaseBase } from "../types.ts";

export const setLfgRolePingCooldown: TAdminUseCaseBase<
    "setLfgRolePingCooldown",
    "repositories.admin.setLfgRolePingCooldown"
> = async function (dependencies, arg) {
    await dependencies.repositories.admin.setLfgRolePingCooldown(arg);
    return {
        kind: EUseCaseResultKind.LFG_ROLE_PING_COOLDOWN_SET,
        value: { minutes: arg.minutes },
    };
};
