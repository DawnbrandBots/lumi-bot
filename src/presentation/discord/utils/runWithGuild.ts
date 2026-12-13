import {
    MessageFlags,
    type CacheType,
    type ChatInputCommandInteraction,
    type InteractionReplyOptions,
} from "discord.js";
import formatCommand from "../commands/formatCommand.ts";
import type { TGuildCommandInteraction } from "../commands/types.ts";
import { createNegativeMessage } from "../message.ts";

export async function runWithGuild(
    arg: Readonly<{
        interaction: ChatInputCommandInteraction<CacheType>;
        run: (interaction: TGuildCommandInteraction) => Promise<void>;
    }>,
): Promise<void> {
    if (!arg.interaction.inGuild()) {
        await arg.interaction.reply(
            createNegativeMessage<InteractionReplyOptions>({
                embed: { description: `${formatCommand([arg.interaction.commandName])} is only available in servers.` },
                flags: MessageFlags.Ephemeral,
            }),
        );
        return;
    }

    await arg.run(arg.interaction);
}
