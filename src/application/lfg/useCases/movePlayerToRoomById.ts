import type { EUseCase } from "../../useCaseIds.ts";
import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import type { TUseCases } from "../../useCases.types.ts";

export const movePlayerToRoomById: TUseCases[EUseCase.LFG_MOVE_PLAYER_TO_ROOM_BY_ID] = async function (
    dependencies,
    { guildId, user, roomId },
) {
    const room = await dependencies.repositories.lfg.findRoomById({ guildId, roomId });
    if (!room) {
        return { kind: EUseCaseResultKind.LFG_ROOM_NOT_FOUND, value: {} } as const;
    }

    return dependencies.services.movePlayerToExistingRoom({ guildId, user, room });
};
