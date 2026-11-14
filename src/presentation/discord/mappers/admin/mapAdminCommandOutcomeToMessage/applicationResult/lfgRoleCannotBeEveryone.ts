import { MessageFlags, type InteractionReplyOptions } from "discord.js";
import { createErrorMessage } from "../../../../message.ts";

export default function lfgRoleCannotBeEveryone() {
    return createErrorMessage<InteractionReplyOptions>({
        embed: {
            description: "`@everyone` cannot be configured as an LFG pingable role.",
        },
        flags: [MessageFlags.Ephemeral],
    });
}
