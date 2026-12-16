import formatCommand from "./formatCommand.ts";
import { MessageFlags, type ChatInputCommandInteraction, type InteractionReplyOptions } from "discord.js";
import { createNegativeMessage } from "../message.ts";
import type { TCommandAccess, TGuildCommandInteraction } from "./types.ts";

export default function checkGuildAccess(
    interaction: ChatInputCommandInteraction,
): TCommandAccess<TGuildCommandInteraction> {
    if (interaction.inGuild()) {
        return { allowed: true, interaction };
    }
    return {
        allowed: false,
        reply: createNegativeMessage<InteractionReplyOptions>({
            embed: { description: `${formatCommand([interaction.commandName])} is only available in servers.` },
            flags: MessageFlags.Ephemeral,
        }),
    };
}
