import type { EService } from "../../serviceIds.ts";
import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import type { TLfgServiceBase } from "../serviceBase.types.ts";

export const transferRoom: TLfgServiceBase<
    EService.LFG_TRANSFER_ROOM,
    "repositories.lfg.findRoomByUser" | "repositories.lfg.setRoomOwner"
> = async function (dependencies, { guildId, room, target }) {
    const previousOwnerId = room.ownerId;
    if (previousOwnerId === target.id) {
        return {
            kind: EUseCaseResultKind.LFG_CANNOT_TRANSFER_TO_YOURSELF,
            value: { userId: previousOwnerId, code: room.code },
        } as const;
    }

    const targetRoom = await dependencies.repositories.lfg.findRoomByUser({ guildId, userId: target.id });
    if (targetRoom?.id !== room.id) {
        return {
            kind: EUseCaseResultKind.LFG_TARGET_USER_NOT_IN_TARGET_ROOM,
            value: { ownerId: previousOwnerId, targetId: target.id, code: room.code },
        } as const;
    }

    const updatedRoom = await dependencies.repositories.lfg.setRoomOwner({ roomId: room.id, ownerId: target.id });
    return {
        kind: EUseCaseResultKind.LFG_OWNERSHIP_TRANSFERRED,
        value: { userId: previousOwnerId, targetId: target.id, room: updatedRoom },
    } as const;
};
