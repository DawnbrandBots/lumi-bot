import type { EAdminResultKind, TAdminResultOfKind } from "../../../../../../application/admin/types.ts";
import { channelMention, MessageFlags, type InteractionReplyOptions } from "discord.js";
import { createPositiveMessage } from "../../../../message.ts";

export default function lfgChannelSet(result: TAdminResultOfKind<EAdminResultKind.LFG_CHANNEL_SET>) {
    return createPositiveMessage<InteractionReplyOptions>({
        embed: {
            description: `LFG messages will be posted in ${channelMention(result.value.channel)}.`,
        },
        flags: [MessageFlags.Ephemeral],
    });
}
