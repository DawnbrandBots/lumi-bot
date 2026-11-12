import type { InteractionReplyOptions, MessageCreateOptions } from "discord.js";

export type TResponseMessage = {
    readonly message: InteractionReplyOptions;
    readonly visibility: "public" | "private";
};

export type TResponsePlan = {
    readonly reply: TResponseMessage;
    readonly followUps?: readonly TResponseMessage[];
    readonly channelPosts?: readonly { readonly channelId: string; readonly message: MessageCreateOptions }[];
};
