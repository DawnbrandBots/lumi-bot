import { randomUUID } from "node:crypto";
import type { TLfgRepository } from "../../../../../application/lfg/repositories.types.ts";
import { toLfgRoom } from "../../mappers/toLfgRoom.ts";
import { LfgRoomPlayer } from "../../models/lfg/roomPlayer.ts";
import { getRoomEntityById } from "./getRoomEntityById.ts";
import type { TLfgRepositoryFunction } from "./types.ts";

export const moveUserToRoom: TLfgRepositoryFunction<TLfgRepository["moveUserToRoom"]> = async (
    arg,
    { roomId, userId },
) => {
    const room = await getRoomEntityById(arg, { roomId });
    const player = arg.em.create(LfgRoomPlayer, {
        id: randomUUID(),
        userId,
        room,
    });
    room.players.add(player);
    return toLfgRoom(room);
};
