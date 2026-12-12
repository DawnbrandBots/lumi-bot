import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import { type TAdminUseCaseBase } from "../types.ts";

export const removeLfgRole: TAdminUseCaseBase<
    "removeLfgRole",
    "repositories.admin.getLfgRole" | "repositories.admin.removeLfgRole"
> = async function (dependencies, arg) {
    const lfgRole = await dependencies.repositories.admin.getLfgRole(arg);
    if (!lfgRole) {
        return { kind: EUseCaseResultKind.LFG_ROLE_CONFIG_NOT_FOUND, value: { role: arg.roleId } };
    }
    await dependencies.repositories.admin.removeLfgRole(arg);
    return { kind: EUseCaseResultKind.LFG_ROLE_REMOVED, value: { role: arg.roleId } };
};
