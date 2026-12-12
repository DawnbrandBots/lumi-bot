import type { EUseCase } from "../../useCaseIds.ts";
import type { TUseCases } from "../../useCases.types.ts";

export const transferOwnedRoomToPlayer: TUseCases[EUseCase.LFG_TRANSFER_OWNED_ROOM_TO_PLAYER] = async function (
    dependencies,
    { guildId, owner, target },
) {
    const result = await dependencies.services.getOwnedRoom({ guildId, owner });
    if (!result.success) {
        return result.value;
    }
    return dependencies.services.transferRoom({ guildId, room: result.value.room, target });
};
