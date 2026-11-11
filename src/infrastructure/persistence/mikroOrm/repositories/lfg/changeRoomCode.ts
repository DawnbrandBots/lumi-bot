import type { TLfgRepository } from "../../../../../application/lfg/repositories.types.ts";
import { getRoomEntityById } from "./getRoomEntityById.ts";
import type { TLfgRepositoryFunction } from "./types.ts";

export const changeRoomCode: TLfgRepositoryFunction<TLfgRepository["changeRoomCode"]> = async (
    arg,
    { roomId, newCode },
) => {
    const room = await getRoomEntityById(arg, { roomId });
    const oldCode = room.code;
    room.code = newCode;
    return { oldCode, newCode };
};
