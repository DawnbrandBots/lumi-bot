import { LFG_CANNOT_PING_EVERYONE_DESCRIPTION } from "../../commands/lfg/constants.ts";
import { createNegativeMessage } from "../../message.ts";

export default function lfgRoleCannotBeEveryone() {
    return createNegativeMessage({
        embed: { description: LFG_CANNOT_PING_EVERYONE_DESCRIPTION },
    });
}
