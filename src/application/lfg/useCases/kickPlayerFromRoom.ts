import type { EUseCase } from "../../useCaseIds.ts";
import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import type { TUseCases } from "../../useCases.types.ts";

export const kickPlayerFromRoom: TUseCases[EUseCase.LFG_KICK_PLAYER_FROM_ROOM] = async function (dependencies, arg) {
    const room = await dependencies.repositories.lfg.findRoomByUser({ guildId: arg.guildId, userId: arg.target.id });
    if (!room) {
        return { kind: EUseCaseResultKind.LFG_TARGET_USER_NOT_IN_ANY_ROOM, value: { targetId: arg.target.id } };
    }
    return dependencies.services.kickFromRoom({ ...arg, room });
};
