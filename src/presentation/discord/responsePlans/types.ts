import type { InteractionReplyOptions, MessageCreateOptions } from "discord.js";

export type TResponsePlan = {
    readonly replies: readonly [InteractionReplyOptions, ...InteractionReplyOptions[]];
    readonly channelPosts?: readonly { readonly channelId: string; readonly message: MessageCreateOptions }[];
};
