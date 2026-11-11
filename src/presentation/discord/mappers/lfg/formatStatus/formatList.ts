import { unorderedList } from "discord.js";
import type { IRoom } from "../../../../../domain/lfg/models/room.types.ts";
import formatRoom from "./formatList/formatRoom.ts";

export default function formatList(rooms: readonly IRoom[]) {
    if (rooms.length === 0) {
        return "No active rooms. :(";
    }
    return unorderedList(rooms.map(formatRoom));
}
