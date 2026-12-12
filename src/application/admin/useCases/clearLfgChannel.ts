import type { EUseCase } from "../../useCaseIds.ts";
import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import type { TUseCases } from "../../useCases.types.ts";

export const clearLfgChannel: TUseCases[EUseCase.ADMIN_CLEAR_LFG_CHANNEL] = async function (dependencies, arg) {
    await dependencies.repositories.admin.clearLfgChannel(arg);
    return { kind: EUseCaseResultKind.LFG_CHANNEL_CLEARED };
};
