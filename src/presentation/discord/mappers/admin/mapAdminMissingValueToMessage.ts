import { MessageFlags, type InteractionReplyOptions } from "discord.js";
import { createErrorMessage } from "../../message.ts";

export default function mapAdminMissingValueToMessage(description: string) {
    return createErrorMessage<InteractionReplyOptions>({
        embed: { description },
        flags: [MessageFlags.Ephemeral],
    });
}
