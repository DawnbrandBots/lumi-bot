import type { EUseCase } from "../../useCaseIds.ts";
import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import type { TUseCases } from "../../useCases.types.ts";

export const getGuildConfig: TUseCases[EUseCase.ADMIN_GET_GUILD_CONFIG] = async function (dependencies, arg) {
    const config = await dependencies.repositories.admin.getGuildConfig(arg);
    return {
        kind: EUseCaseResultKind.LFG_GET_CONFIG,
        value: config,
    };
};
