import { MessageFlags, type InteractionReplyOptions } from "discord.js";
import { createPositiveMessage } from "../../../../message.ts";

export default function lfgChannelCleared() {
    return createPositiveMessage<InteractionReplyOptions>({
        embed: {
            description: "LFG messages are now only visible by command users.",
        },
        flags: [MessageFlags.Ephemeral],
    });
}
