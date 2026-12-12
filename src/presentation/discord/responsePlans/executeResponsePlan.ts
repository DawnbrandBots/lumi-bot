import type { ChatInputCommandInteraction, MessageComponentInteraction } from "discord.js";
import sendChannelPost from "./executeResponsePlan/sendChannelPost.ts";
import type { TResponsePlan } from "./types.ts";

type TResponseInteraction = Pick<
    ChatInputCommandInteraction | MessageComponentInteraction,
    "reply" | "followUp" | "guild"
>;

export default async function executeResponsePlan(arg: {
    readonly interaction: TResponseInteraction;
    readonly plan: TResponsePlan;
}): Promise<void> {
    const [reply, ...followUps] = arg.plan.replies;
    await arg.interaction.reply(reply);
    for (const message of followUps) {
        await arg.interaction.followUp(message);
    }
    for (const post of arg.plan.channelPosts ?? []) {
        await sendChannelPost({ guild: arg.interaction.guild, post });
    }
}
