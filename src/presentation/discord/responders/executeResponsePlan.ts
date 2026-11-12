import debug from "debug";
import { ChannelType, type InteractionReplyOptions } from "discord.js";
import type { TResponsePlan } from "./responsePlan.ts";
import withVisibility from "./executeResponsePlan/withVisibility.ts";

const log = debug("bot:response");

/** Sends the initial reply, follow-ups, and any requested channel posts in order. */
export default async function executeResponsePlan(arg: {
    readonly interaction: {
        reply(message: InteractionReplyOptions): Promise<unknown>;
        followUp(message: InteractionReplyOptions): Promise<unknown>;
        readonly guild?: {
            readonly channels: {
                fetch(id: string): Promise<{
                    readonly type: ChannelType;
                    send(message: InteractionReplyOptions): Promise<unknown>;
                } | null>;
            };
        } | null;
    };
    readonly plan: TResponsePlan;
}): Promise<void> {
    await arg.interaction.reply(withVisibility(arg.plan.reply));
    for (const followUp of arg.plan.followUps ?? []) {
        await arg.interaction.followUp(withVisibility(followUp));
    }
    for (const post of arg.plan.channelPosts ?? []) {
        try {
            const channel = await arg.interaction.guild?.channels.fetch(post.channelId);
            if (channel?.type === ChannelType.GuildText) {
                await channel.send(post.message);
            } else {
                log(`Channel ${post.channelId} is unavailable or not a guild text channel.`);
            }
        } catch (error) {
            log("Failed to publish response", error);
        }
    }
}
