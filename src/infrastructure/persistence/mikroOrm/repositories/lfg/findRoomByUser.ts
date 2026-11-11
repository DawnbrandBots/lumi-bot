import type { TLfgRepository } from "../../../../../application/lfg/repositories.types.ts";
import { toLfgRoom } from "../../mappers/toLfgRoom.ts";
import { LfgRoomPlayer } from "../../models/lfg/roomPlayer.ts";
import type { TLfgRepositoryFunction } from "./types.ts";

export const findRoomByUser: TLfgRepositoryFunction<TLfgRepository["findRoomByUser"]> = async (
    arg,
    { guildId, userId },
) => {
    const player = await arg.em.findOne(LfgRoomPlayer, { userId, room: { guildId } }, { populate: ["room.players"] });
    return player ? toLfgRoom(player.room) : null;
};
