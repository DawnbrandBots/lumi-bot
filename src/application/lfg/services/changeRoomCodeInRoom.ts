import type { EService } from "../../serviceIds.ts";
import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import { isValidRoomCode } from "../../../domain/lfg/rules/room.ts";
import type { TLfgServiceBase } from "../serviceBase.types.ts";

export const changeRoomCodeInRoom: TLfgServiceBase<
    EService.LFG_CHANGE_ROOM_CODE_IN_ROOM,
    "repositories.lfg.changeRoomCode" | "repositories.lfg.findRoomByCode"
> = async function (dependencies, { guildId, room, newCode }) {
    if (!isValidRoomCode(newCode)) {
        return { kind: EUseCaseResultKind.LFG_INVALID_ROOM_CODE } as const;
    }

    const existingRoom = await dependencies.repositories.lfg.findRoomByCode({ guildId, code: newCode });
    if (existingRoom) {
        return { kind: EUseCaseResultKind.LFG_ROOM_ALREADY_EXISTS, value: { code: newCode } } as const;
    }

    return {
        kind: EUseCaseResultKind.LFG_ROOM_CODE_CHANGED,
        value: await dependencies.repositories.lfg.changeRoomCode({ roomId: room.id, newCode }),
    } as const;
};
