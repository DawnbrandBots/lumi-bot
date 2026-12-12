import type { EService } from "../../serviceIds.ts";
import { EUseCaseResultKind } from "../../useCaseResultKinds.ts";
import { AMOUNT_OF_PLAYERS_IN_A_BATTLE } from "../../../domain/game/constants.ts";
import type { TLfgServiceBase } from "../serviceBase.types.ts";

export const movePlayerToExistingRoom: TLfgServiceBase<
    EService.LFG_MOVE_PLAYER_TO_EXISTING_ROOM,
    "repositories.lfg.findRoomByUser" | "repositories.lfg.moveUserToRoom" | "services.removePlayerFromRoom"
> = async function (dependencies, { guildId, user, room }) {
    const currentRoom = await dependencies.repositories.lfg.findRoomByUser({ guildId, userId: user.id });
    if (currentRoom?.id === room.id) {
        return {
            kind: EUseCaseResultKind.LFG_ALREADY_IN_TARGET_ROOM,
            value: { userId: user.id, room },
        } as const;
    }

    if (room.playerIds.length >= AMOUNT_OF_PLAYERS_IN_A_BATTLE) {
        return { kind: EUseCaseResultKind.LFG_ROOM_IS_FULL, value: { code: room.code } } as const;
    }

    const leftRoomCode = currentRoom?.code;
    const removalResult = currentRoom
        ? await dependencies.services.removePlayerFromRoom({ room: currentRoom, userId: user.id })
        : undefined;
    const updatedRoom = await dependencies.repositories.lfg.moveUserToRoom({ roomId: room.id, userId: user.id });

    return {
        kind: EUseCaseResultKind.LFG_ROOM_JOINED,
        value: { userId: user.id, room: updatedRoom, leftRoomCode, removalResult },
    } as const;
};
