import { LFG_ROLE_TO_PING_DELETED_DESCRIPTION } from "../../../../../presentation/discord/commands/lfg/constants.ts";
import { createNegativeMessage } from "../../../../../presentation/discord/message.ts";

export default function mapLfgRoleNotFound() {
    return createNegativeMessage({
        embed: { description: LFG_ROLE_TO_PING_DELETED_DESCRIPTION },
    });
}
