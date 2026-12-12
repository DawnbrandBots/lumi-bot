import type { EUseCase } from "../../useCaseIds.ts";
import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import type { TUseCases } from "../../useCases.types.ts";

export const disbandRoom: TUseCases[EUseCase.LFG_DISBAND_ROOM] = async function (dependencies, { guildId, code }) {
    const room = await dependencies.repositories.lfg.findRoomByCode({ guildId, code });
    if (!room) {
        return { kind: EUseCaseResultKind.LFG_ROOM_NOT_FOUND, value: { code } } as const;
    }
    await dependencies.repositories.lfg.removeRoom({ roomId: room.id });
    return { kind: EUseCaseResultKind.LFG_ROOM_DISBANDED, value: { userId: room.ownerId, code: room.code } } as const;
};
