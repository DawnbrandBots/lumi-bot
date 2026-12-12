import type { EUseCase } from "../../useCaseIds.ts";
import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import type { TUseCases } from "../../useCases.types.ts";

export const changeRoomCode: TUseCases[EUseCase.LFG_CHANGE_ROOM_CODE] = async function (
    dependencies,
    { guildId, code, newCode },
) {
    const room = await dependencies.repositories.lfg.findRoomByCode({ guildId, code });
    if (!room) {
        return { kind: EUseCaseResultKind.LFG_ROOM_NOT_FOUND, value: { code } } as const;
    }
    return dependencies.services.changeRoomCodeInRoom({ guildId, room, newCode });
};
