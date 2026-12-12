import type { EService } from "../../serviceIds.ts";
import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import type { TLfgServiceBase } from "../serviceBase.types.ts";

export const getOwnedRoom: TLfgServiceBase<EService.LFG_GET_OWNED_ROOM, "repositories.lfg.findRoomByUser"> =
    async function (dependencies, { guildId, owner }) {
        const room = await dependencies.repositories.lfg.findRoomByUser({ guildId, userId: owner.id });
        if (!room) {
            return { success: false, value: { kind: EUseCaseResultKind.LFG_NOT_IN_A_ROOM } };
        }
        if (room.ownerId !== owner.id) {
            return { success: false, value: { kind: EUseCaseResultKind.LFG_NOT_ROOM_OWNER } };
        }
        return { success: true, value: { room } };
    };
