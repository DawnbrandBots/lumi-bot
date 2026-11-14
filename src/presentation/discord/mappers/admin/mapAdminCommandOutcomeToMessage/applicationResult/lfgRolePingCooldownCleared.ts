import { MessageFlags, type InteractionReplyOptions } from "discord.js";
import { createPositiveMessage } from "../../../../message.ts";

export default function lfgRolePingCooldownCleared() {
    return createPositiveMessage<InteractionReplyOptions>({
        embed: {
            description: "LFG role ping cooldown value was cleared.",
        },
        flags: [MessageFlags.Ephemeral],
    });
}
