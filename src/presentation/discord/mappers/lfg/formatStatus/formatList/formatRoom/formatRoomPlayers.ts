import { userMention } from "discord.js";
import type { IRoom } from "../../../../../../../domain/lfg/models/room.types.ts";

export default function formatRoomPlayers(room: IRoom) {
    return room.playerIds
        .toSorted((a, b) => (a === room.ownerId ? -1 : b === room.ownerId ? 1 : 0))
        .map((playerId) => `${userMention(playerId)}${playerId === room.ownerId ? ` (owner)` : ""}`)
        .join(", ");
}
