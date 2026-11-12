import { MessageFlags, type InteractionReplyOptions } from "discord.js";
import type { TResponseMessage } from "../responsePlan.ts";

export default function withVisibility(arg: TResponseMessage): InteractionReplyOptions {
    if (arg.visibility === "public") return arg.message;
    return {
        ...arg.message,
        flags: [arg.message.flags ?? [], MessageFlags.Ephemeral],
    };
}
