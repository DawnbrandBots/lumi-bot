import { LFG_ROLE_TO_PING_DELETED_DESCRIPTION } from "../../commands/lfg/constants.ts";
import { createNegativeMessage } from "../../message.ts";

export default function lfgRoleNotFound() {
    return createNegativeMessage({
        embed: { description: LFG_ROLE_TO_PING_DELETED_DESCRIPTION },
    });
}
