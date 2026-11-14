import { LFG_ROLE_NOT_CONFIGURED_DESCRIPTION } from "../../commands/lfg/constants.ts";
import { createNegativeMessage } from "../../message.ts";

export default function lfgRoleNotConfigured() {
    return createNegativeMessage({
        embed: { description: LFG_ROLE_NOT_CONFIGURED_DESCRIPTION },
    });
}
