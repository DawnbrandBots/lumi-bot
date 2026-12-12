import type { EUseCase } from "../../useCaseIds.ts";
import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import type { TUseCases } from "../../useCases.types.ts";

export const pingRoom: TUseCases[EUseCase.LFG_PING_ROOM] = async function (dependencies, { guildId, code }) {
    const config = await dependencies.repositories.admin.getGuildConfig({ guildId });
    if (!config?.lfgChannel) {
        return { kind: EUseCaseResultKind.LFG_CHANNEL_NOT_SET };
    }

    const room = await dependencies.repositories.lfg.findRoomByCode({ guildId, code });
    if (!room) {
        return { kind: EUseCaseResultKind.LFG_ROOM_NOT_FOUND, value: { code } };
    }
    return { kind: EUseCaseResultKind.LFG_ROOM_PINGED, value: { room } };
};
