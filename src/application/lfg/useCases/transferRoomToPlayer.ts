import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import type { TLfgUseCaseBase } from "../types.ts";

export const transferRoomToPlayer: TLfgUseCaseBase<
    "transferRoomToPlayer",
    "repositories.lfg.findRoomByCode" | "services.transferRoom"
> = async function (dependencies, { guildId, code, target }) {
    const room = await dependencies.repositories.lfg.findRoomByCode({ guildId, code });
    if (!room) {
        return { kind: EUseCaseResultKind.LFG_ROOM_NOT_FOUND, value: { code } } as const;
    }
    return dependencies.services.transferRoom({ guildId, room, target });
};
