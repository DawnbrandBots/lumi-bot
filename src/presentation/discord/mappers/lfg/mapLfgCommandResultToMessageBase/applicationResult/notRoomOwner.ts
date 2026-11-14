import { createNegativeMessage } from "../../../../message.ts";

export default function notRoomOwner() {
    return createNegativeMessage({
        embed: {
            description: "Only the room owner can do that.",
        },
    });
}
