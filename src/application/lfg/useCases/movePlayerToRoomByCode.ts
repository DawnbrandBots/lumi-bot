import type { EUseCase } from "../../useCaseIds.ts";
import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import type { TUseCases } from "../../useCases.types.ts";

export const movePlayerToRoomByCode: TUseCases[EUseCase.LFG_MOVE_PLAYER_TO_ROOM_BY_CODE] = async function (
    dependencies,
    { guildId, user, code },
) {
    const room = await dependencies.repositories.lfg.findRoomByCode({ guildId, code });
    if (!room) {
        return { kind: EUseCaseResultKind.LFG_ROOM_NOT_FOUND, value: { code } } as const;
    }

    return dependencies.services.movePlayerToExistingRoom({ guildId, user, room });
};
