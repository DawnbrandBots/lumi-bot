import type { EUseCase } from "../../useCaseIds.ts";
import type { TUseCases } from "../../useCases.types.ts";

export const changeOwnedRoomCode: TUseCases[EUseCase.LFG_CHANGE_OWNED_ROOM_CODE] = async function (
    dependencies,
    { guildId, owner, newCode },
) {
    const result = await dependencies.services.getOwnedRoom({ guildId, owner });
    if (!result.success) {
        return result.value;
    }
    return dependencies.services.changeRoomCodeInRoom({ guildId, room: result.value.room, newCode });
};
