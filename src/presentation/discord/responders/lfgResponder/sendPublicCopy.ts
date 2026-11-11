import debug from "debug";
import type { TextChannel } from "discord.js";
import { ChannelType } from "discord.js";
import type { TLfgResponseInteraction } from "../lfgResponder.ts";

const log = debug("bot:lfg");

export default async function sendPublicCopy(arg: {
    interaction: TLfgResponseInteraction;
    channelId: string;
    message: Parameters<TextChannel["send"]>[0];
}): Promise<void> {
    try {
        const channel = await arg.interaction.guild?.channels.fetch(arg.channelId);
        if (!channel || channel.type !== ChannelType.GuildText) {
            log(`Configured LFG channel ${arg.channelId} is unavailable or not a guild text channel.`);
            return;
        }
        await channel.send(arg.message);
    } catch (error) {
        log("Failed to publish LFG response", error);
    }
}
