import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import type { TLfgUseCaseBase } from "../types.ts";

export const disbandOwnedRoom: TLfgUseCaseBase<
    "disbandOwnedRoom",
    "services.getOwnedRoom" | "repositories.lfg.removeRoom"
> = async function (dependencies, { guildId, owner }) {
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
