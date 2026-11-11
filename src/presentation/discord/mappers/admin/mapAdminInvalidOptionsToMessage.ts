import { MessageFlags, type InteractionReplyOptions } from "discord.js";
import { createErrorMessage } from "../../message.ts";

export default function mapAdminInvalidOptionsToMessage() {
    return createErrorMessage<InteractionReplyOptions>({
        embed: { description: "Invalid options" },
        flags: [MessageFlags.Ephemeral],
    });
}
