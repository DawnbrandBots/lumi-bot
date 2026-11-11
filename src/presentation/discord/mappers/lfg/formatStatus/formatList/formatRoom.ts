import type { IRoom } from "../../../../../../domain/lfg/models/room.types.ts";
import formatRoomCode from "../../formatRoomCode.ts";
import formatRoomPlayers from "./formatRoom/formatRoomPlayers.ts";

export default function formatRoom(room: IRoom) {
    return `${formatRoomCode(room.code)}: ${formatRoomPlayers(room)}`;
}
