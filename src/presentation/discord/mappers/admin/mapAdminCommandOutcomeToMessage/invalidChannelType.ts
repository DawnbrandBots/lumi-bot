import { MessageFlags, type InteractionReplyOptions } from "discord.js";
import { createErrorMessage } from "../../../message.ts";

export default function invalidChannelType() {
    return createErrorMessage<InteractionReplyOptions>({
        embed: { description: "Only guild text channels can be used as the LFG public channel." },
        flags: [MessageFlags.Ephemeral],
    });
}
