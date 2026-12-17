import { MessageFlags, type ChatInputCommandInteraction, type InteractionReplyOptions } from "discord.js";
import formatCommand from "../../../presentation/discord/commands/formatCommand.ts";
import type { TCommandRunHandler, TGuildCommandInteraction } from "../../../presentation/discord/commands/types.ts";
import { createNegativeMessage } from "../../../presentation/discord/message.ts";
import type { TCommandConfig, TSelectedRoute, TStoredCommandConfig } from "./config.types.ts";
import executeUseCase from "./executeUseCase.ts";
import resolveOutcome from "./resolveOutcome.ts";
import respondToCommand from "./respondToCommand.ts";
import { EUseCase } from "./useCases.ts";

type TPublicConfig = TCommandConfig<ChatInputCommandInteraction, unknown, TSelectedRoute>;
type TGuildConfig = TCommandConfig<TGuildCommandInteraction, unknown, TSelectedRoute>;

export default function compileCommand(config: TStoredCommandConfig): TCommandRunHandler {
    return async (dependencies, interaction) => {
        const { useCases } = dependencies;
        // The registry validates each config before storage erases its outcome and route types.
        if (!config.guildOnly) {
            const publicConfig = config as TPublicConfig;
            const outcome = await resolveOutcome({ handling: publicConfig, interaction, useCases });
            await respondToCommand({
                planResponse: publicConfig.planResponse,
                outcome,
                context: undefined,
                interaction,
            });
            return;
        }

        if (!interaction.inGuild()) {
            const reply = createNegativeMessage<InteractionReplyOptions>({
                embed: { description: `${formatCommand([interaction.commandName])} is only available in servers.` },
                flags: MessageFlags.Ephemeral,
            });
            await interaction.reply(reply);
            return;
        }

        const guildConfig = await executeUseCase({
            useCases,
            useCase: EUseCase.ADMIN_GET_GUILD_CONFIG,
            input: { guildId: interaction.guildId },
        });
        const guildCommandConfig = config as TGuildConfig;
        const outcome = await resolveOutcome({ handling: guildCommandConfig, interaction, useCases });
        await respondToCommand({
            planResponse: guildCommandConfig.planResponse,
            outcome,
            context: guildConfig.value,
            interaction,
        });
    };
}
