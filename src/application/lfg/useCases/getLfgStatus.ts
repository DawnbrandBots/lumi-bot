import type { EUseCase } from "../../useCaseIds.ts";
import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import type { TUseCases } from "../../useCases.types.ts";

export const getLfgStatus: TUseCases[EUseCase.LFG_GET_LFG_STATUS] = async function (dependencies, { guildId }) {
    const [guildConfig, rooms] = await Promise.all([
        dependencies.repositories.admin.getGuildConfig({ guildId }),
        dependencies.repositories.lfg.listRooms({ guildId }),
    ]);

    return {
        kind: EUseCaseResultKind.LFG_STATUS,
        value: { guildConfig, rooms },
    } as const;
};
