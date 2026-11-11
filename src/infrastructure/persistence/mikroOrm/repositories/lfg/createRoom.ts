import { randomUUID } from "node:crypto";
import type { TLfgRepository } from "../../../../../application/lfg/repositories.types.ts";
import { toLfgRoom } from "../../mappers/toLfgRoom.ts";
import { LfgRoom } from "../../models/lfg/room.ts";
import { LfgRoomPlayer } from "../../models/lfg/roomPlayer.ts";
import type { TLfgRepositoryFunction } from "./types.ts";

export const createRoom: TLfgRepositoryFunction<TLfgRepository["createRoom"]> = (arg, { guildId, ownerId, code }) => {
    const room = arg.em.create(LfgRoom, {
        id: randomUUID(),
        guildId,
        code,
        ownerId,
    });
    const player = arg.em.create(LfgRoomPlayer, {
        id: randomUUID(),
        userId: ownerId,
        room,
    });
    room.players.add(player);
    return toLfgRoom(room);
};
