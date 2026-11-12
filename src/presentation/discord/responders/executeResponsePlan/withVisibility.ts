import { MessageFlags, MessageFlagsBitField, type InteractionReplyOptions } from "discord.js";
import type { TResponseMessage } from "../responsePlan.ts";

export default function withVisibility(arg: TResponseMessage): InteractionReplyOptions {
    if (arg.visibility === "public") return arg.message;
    const flags = arg.message.flags;
    if (
        (typeof flags === "number" && (flags & MessageFlags.Ephemeral) !== 0) ||
        flags === "Ephemeral" ||
        (flags instanceof MessageFlagsBitField && flags.has(MessageFlags.Ephemeral)) ||
        (Array.isArray(flags) && flags.includes(MessageFlags.Ephemeral))
    ) {
        return arg.message;
    }
    return {
        ...arg.message,
        flags: arg.message.flags === undefined ? [MessageFlags.Ephemeral] : [arg.message.flags, MessageFlags.Ephemeral],
    };
}
