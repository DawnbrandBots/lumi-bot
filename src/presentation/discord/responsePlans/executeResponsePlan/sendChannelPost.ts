import debug from "debug";
import { ChannelType, type ChatInputCommandInteraction } from "discord.js";
import type { TResponsePlan } from "../types.ts";

const log = debug("bot:response");

export default async function sendChannelPost(arg: {
    readonly guild: ChatInputCommandInteraction["guild"];
    readonly post: NonNullable<TResponsePlan["channelPosts"]>[number];
}): Promise<void> {
    try {
        const channel = await arg.guild?.channels.fetch(arg.post.channelId);
        if (!channel || channel.type !== ChannelType.GuildText) {
            log(`Channel ${arg.post.channelId} is unavailable or not a guild text channel.`);
            return;
        }
        await channel.send(arg.post.message);
    } catch (error) {
        log("Failed to publish response", error);
    }
}
