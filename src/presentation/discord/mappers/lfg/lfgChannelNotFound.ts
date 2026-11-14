import { LFG_NO_CHANNEL_TO_PING_DESCRIPTION } from "../../commands/lfg/constants.ts";
import { createNegativeMessage } from "../../message.ts";

export default function lfgChannelNotFound() {
    return createNegativeMessage({
        embed: { description: LFG_NO_CHANNEL_TO_PING_DESCRIPTION },
    });
}
