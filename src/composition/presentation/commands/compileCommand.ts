import { MessageFlags, type ChatInputCommandInteraction, type InteractionReplyOptions } from "discord.js";
import formatCommand from "../../../presentation/discord/commands/formatCommand.ts";
import type { TCommandRunHandler, TGuildCommandInteraction } from "../../../presentation/discord/commands/types.ts";
import { createNegativeMessage } from "../../../presentation/discord/message.ts";
import executeResponsePlan from "../../../presentation/discord/responsePlans/executeResponsePlan.ts";
import type { TCommandConfig, TSelectedRoute, TStoredCommandConfig } from "./config.types.ts";
import executeUseCase from "./executeUseCase.ts";
import runConfiguredCommand from "./runConfiguredCommand.ts";
import { EUseCase } from "./useCases.ts";

type TPublicConfig = TCommandConfig<ChatInputCommandInteraction, unknown, TSelectedRoute>;
type TGuildConfig = TCommandConfig<TGuildCommandInteraction, unknown, TSelectedRoute>;

export default function compileCommand(config: TStoredCommandConfig): TCommandRunHandler {
    return async (dependencies, interaction) => {
        // The registry validates each config before storage erases its outcome and route types.
        if (!config.guildOnly) {
            await runConfiguredCommand({
                config: config as TPublicConfig,
                context: undefined,
                dependencies,
                interaction,
            });
            return;
        }

        if (!interaction.inGuild()) {
            const reply = createNegativeMessage<InteractionReplyOptions>({
                embed: { description: `${formatCommand([interaction.commandName])} is only available in servers.` },
                flags: MessageFlags.Ephemeral,
            });
            await executeResponsePlan({ interaction, plan: { replies: [reply] } });
            return;
        }

        const guildConfig = await executeUseCase({
            useCases: dependencies.useCases,
            useCase: EUseCase.ADMIN_GET_GUILD_CONFIG,
            input: { guildId: interaction.guildId },
        });
        await runConfiguredCommand({
            config: config as TGuildConfig,
            context: guildConfig.value,
            dependencies,
            interaction,
        });
    };
}
