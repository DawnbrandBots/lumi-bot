import { createNegativeMessage } from "../../../../message.ts";

export default function notInARoom() {
    return createNegativeMessage({
        embed: { description: "Join or create a room first." },
    });
}
