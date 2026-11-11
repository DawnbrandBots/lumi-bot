import { createNegativeMessage } from "../../../../../presentation/discord/message.ts";

export default function notInARoom() {
    return createNegativeMessage({
        embed: { description: "Join or create a room first." },
    });
}
