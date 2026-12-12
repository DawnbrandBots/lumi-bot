import type { EUseCase } from "../../useCaseIds.ts";
import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import type { TUseCases } from "../../useCases.types.ts";

export const setLfgChannel: TUseCases[EUseCase.ADMIN_SET_LFG_CHANNEL] = async function (dependencies, arg) {
    await dependencies.repositories.admin.setLfgChannel(arg);
    return {
        kind: EUseCaseResultKind.LFG_CHANNEL_SET,
        value: { channel: arg.channelId },
    };
};
