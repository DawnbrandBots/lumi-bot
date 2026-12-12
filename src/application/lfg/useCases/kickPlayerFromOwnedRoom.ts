import type { EUseCase } from "../../useCaseIds.ts";
import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import type { TUseCases } from "../../useCases.types.ts";

export const kickPlayerFromOwnedRoom: TUseCases[EUseCase.LFG_KICK_PLAYER_FROM_OWNED_ROOM] = async function (
    dependencies,
    { guildId, owner, target },
) {
    const result = await dependencies.services.getOwnedRoom({ guildId, owner });
    if (!result.success) {
        return result.value;
    }
    if (owner.id === target.id) {
        return { kind: EUseCaseResultKind.LFG_CANNOT_KICK_YOURSELF } as const;
    }
    return dependencies.services.kickFromRoom({ guildId, room: result.value.room, target });
};
