import { createNegativeMessage } from "../../../../../presentation/discord/message.ts";

export default function mapNotRoomOwner() {
    return createNegativeMessage({
        embed: {
            description: "Only the room owner can do that.",
        },
    });
}
