import type { EUseCase } from "../../useCaseIds.ts";
import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import type { TUseCases } from "../../useCases.types.ts";

export const disbandOwnedRoom: TUseCases[EUseCase.LFG_DISBAND_OWNED_ROOM] = async function (
    dependencies,
    { guildId, owner },
) {
    const result = await dependencies.services.getOwnedRoom({ guildId, owner });
    if (!result.success) {
        return result.value;
    }
    await dependencies.repositories.lfg.removeRoom({ roomId: result.value.room.id });
    return {
        kind: EUseCaseResultKind.LFG_ROOM_DISBANDED,
        value: { userId: result.value.room.ownerId, code: result.value.room.code },
    } as const;
};
