import { createNegativeMessage } from "../../../../../presentation/discord/message.ts";

export default function mapNotInARoom() {
    return createNegativeMessage({
        embed: { description: "Join or create a room first." },
    });
}
