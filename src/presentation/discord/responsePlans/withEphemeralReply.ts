import { MessageFlags, type InteractionReplyOptions } from "discord.js";

export default function withEphemeralReply(message: InteractionReplyOptions): InteractionReplyOptions {
    return { ...message, flags: [message.flags ?? [], MessageFlags.Ephemeral] };
}
