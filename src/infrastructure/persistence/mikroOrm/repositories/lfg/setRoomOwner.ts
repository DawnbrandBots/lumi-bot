import type { TLfgRepository } from "../../../../../application/lfg/repositories.types.ts";
import { toLfgRoom } from "../../mappers/toLfgRoom.ts";
import { getRoomEntityById } from "./getRoomEntityById.ts";
import type { TLfgRepositoryFunction } from "./types.ts";

export const setRoomOwner: TLfgRepositoryFunction<TLfgRepository["setRoomOwner"]> = async (
    arg,
    { roomId, ownerId },
) => {
    const room = await getRoomEntityById(arg, { roomId });
    room.ownerId = ownerId;
    return toLfgRoom(room);
};
