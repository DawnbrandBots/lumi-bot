import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import type { TLfgUseCaseBase } from "../types.ts";

export const leaveRoom: TLfgUseCaseBase<
    "leaveRoom",
    "repositories.lfg.findRoomByUser" | "services.removePlayerFromRoom"
> = async function (dependencies, { guildId, user }) {
    const room = await dependencies.repositories.lfg.findRoomByUser({ guildId, userId: user.id });
    if (!room) {
        return { kind: EUseCaseResultKind.LFG_NOT_IN_A_ROOM } as const;
    }

    const removalResult = await dependencies.services.removePlayerFromRoom({ room, userId: user.id });
    return {
        kind: EUseCaseResultKind.LFG_ROOM_LEFT,
        value: { ...removalResult, code: room.code, userId: user.id },
    } as const;
};
