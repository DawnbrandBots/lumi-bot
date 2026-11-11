import { LFG_NO_CHANNEL_TO_PING_DESCRIPTION } from "../../../../../presentation/discord/commands/lfg/constants.ts";
import { createNegativeMessage } from "../../../../../presentation/discord/message.ts";

export default function mapLfgChannelNotFound() {
    return createNegativeMessage({
        embed: { description: LFG_NO_CHANNEL_TO_PING_DESCRIPTION },
    });
}
