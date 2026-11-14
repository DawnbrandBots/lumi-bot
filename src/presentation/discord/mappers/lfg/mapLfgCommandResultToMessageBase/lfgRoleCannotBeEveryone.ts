import { LFG_CANNOT_PING_EVERYONE_DESCRIPTION } from "../../../../../presentation/discord/commands/lfg/constants.ts";
import { createNegativeMessage } from "../../../../../presentation/discord/message.ts";

export default function lfgRoleCannotBeEveryone() {
    return createNegativeMessage({
        embed: { description: LFG_CANNOT_PING_EVERYONE_DESCRIPTION },
    });
}
