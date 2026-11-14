import { LFG_ROLE_NOT_CONFIGURED_DESCRIPTION } from "../../../../../presentation/discord/commands/lfg/constants.ts";
import { createNegativeMessage } from "../../../../../presentation/discord/message.ts";

export default function lfgRoleNotConfigured() {
    return createNegativeMessage({
        embed: { description: LFG_ROLE_NOT_CONFIGURED_DESCRIPTION },
    });
}
