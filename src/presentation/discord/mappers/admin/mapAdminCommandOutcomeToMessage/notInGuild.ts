import { MessageFlags, type InteractionReplyOptions } from "discord.js";
import { createErrorMessage } from "../../../message.ts";

export default function notInGuild() {
    return createErrorMessage<InteractionReplyOptions>({
        embed: { title: "Admin unavailable", description: "Admin commands are only available in servers." },
        flags: MessageFlags.Ephemeral,
    });
}
