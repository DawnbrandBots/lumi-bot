import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import { type TAdminUseCaseBase } from "../types.ts";

export const getGuildConfig: TAdminUseCaseBase<"getGuildConfig", "repositories.admin.getGuildConfig"> = async function (
    dependencies,
    arg,
) {
    const config = await dependencies.repositories.admin.getGuildConfig(arg);
    return {
        kind: EUseCaseResultKind.LFG_GET_CONFIG,
        value: config,
    };
};
