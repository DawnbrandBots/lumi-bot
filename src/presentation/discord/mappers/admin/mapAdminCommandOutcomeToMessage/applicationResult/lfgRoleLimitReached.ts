import { MessageFlags, type InteractionReplyOptions } from "discord.js";
import { ADMIN_LFG_ROLE_LIMIT } from "../../../../../../application/admin/constants.ts";
import { createErrorMessage } from "../../../../message.ts";

export default function lfgRoleLimitReached() {
    return createErrorMessage<InteractionReplyOptions>({
        embed: {
            description: `Servers can configure up to ${ADMIN_LFG_ROLE_LIMIT} LFG pingable roles.`,
        },
        flags: [MessageFlags.Ephemeral],
    });
}
