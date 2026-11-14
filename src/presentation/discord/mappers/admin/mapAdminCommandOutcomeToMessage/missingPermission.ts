import { MessageFlags, type InteractionReplyOptions } from "discord.js";
import { createErrorMessage } from "../../../message.ts";

export default function missingPermission() {
    return createErrorMessage<InteractionReplyOptions>({
        embed: {
            title: "Missing permission",
            description: "You need the Manage Server permission to use admin commands.",
        },
        flags: MessageFlags.Ephemeral,
    });
}
