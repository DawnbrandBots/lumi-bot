import type { EUseCase } from "../../useCaseIds.ts";
import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import type { TUseCases } from "../../useCases.types.ts";

export const getRoomList: TUseCases[EUseCase.LFG_GET_ROOM_LIST] = async function (
    dependencies,
    { guildId, omitFullRooms },
) {
    const value = await dependencies.repositories.lfg.listRooms({ guildId, omitFullRooms });

    return { kind: EUseCaseResultKind.LFG_ROOM_LIST, value } as const;
};
