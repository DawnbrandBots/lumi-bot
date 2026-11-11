import debug from "debug";
import type { InteractionReplyOptions } from "discord.js";
import { ChannelType, MessageFlags } from "discord.js";
import type { TLfgResponseInteraction } from "../lfgResponder.ts";

const log = debug("bot:lfg");

export default async function sendPublicCopy(arg: {
    interaction: TLfgResponseInteraction;
    channelId: string;
    message: InteractionReplyOptions;
}): Promise<void> {
    try {
        const channel = await arg.interaction.guild?.channels.fetch(arg.channelId);
        if (!channel || channel.type !== ChannelType.GuildText) {
            log(`Configured LFG channel ${arg.channelId} is unavailable or not a guild text channel.`);
            return;
        }
        const flags: readonly [MessageFlags.IsComponentsV2] | undefined = arg.message.flags
            ? [MessageFlags.IsComponentsV2]
            : undefined;
        await channel.send({ ...arg.message, flags });
    } catch (error) {
        log("Failed to publish LFG response", error);
    }
}
