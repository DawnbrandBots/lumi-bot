import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import type { TLfgUseCaseBase } from "../types.ts";

export const changeRoomCode: TLfgUseCaseBase<
    "changeRoomCode",
    "repositories.lfg.findRoomByCode" | "services.changeRoomCodeInRoom"
> = async function (dependencies, { guildId, code, newCode }) {
    const room = await dependencies.repositories.lfg.findRoomByCode({ guildId, code });
    if (!room) {
        return { kind: EUseCaseResultKind.LFG_ROOM_NOT_FOUND, value: { code } } as const;
    }
    return dependencies.services.changeRoomCodeInRoom({ guildId, room, newCode });
};
