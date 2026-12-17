import { MessageFlags, type InteractionReplyOptions } from "discord.js";
import formatCommand from "../../../presentation/discord/commands/formatCommand.ts";
import type { TCommandRunHandler, TGuildCommandInteraction } from "../../../presentation/discord/commands/types.ts";
import { createNegativeMessage } from "../../../presentation/discord/message.ts";
import type { TCommandConfig, TSelectedRoute } from "./config.types.ts";
import executeUseCase from "./executeUseCase.ts";
import resolveOutcome from "./resolveOutcome.ts";
import respondToCommand from "./respondToCommand.ts";
import { EUseCase } from "./useCases.ts";

export default function compileGuildCommand<Outcome, Route extends TSelectedRoute>(
    config: TCommandConfig<TGuildCommandInteraction, Outcome, Route>,
): TCommandRunHandler {
    return async (dependencies, interaction) => {
        if (!interaction.inGuild()) {
            const reply = createNegativeMessage<InteractionReplyOptions>({
                embed: { description: `${formatCommand([interaction.commandName])} is only available in servers.` },
                flags: MessageFlags.Ephemeral,
            });
            await interaction.reply(reply);
            return;
        }

        const guildConfig = await executeUseCase({
            useCases: dependencies.useCases,
            useCase: EUseCase.ADMIN_GET_GUILD_CONFIG,
            input: { guildId: interaction.guildId },
        });
        const outcome = await resolveOutcome({ handling: config, interaction, useCases: dependencies.useCases });
        await respondToCommand({
            planResponse: config.planResponse,
            outcome,
            context: guildConfig.value,
            interaction,
        });
    };
}
