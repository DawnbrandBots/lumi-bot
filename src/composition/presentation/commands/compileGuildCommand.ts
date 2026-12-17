import { MessageFlags, type InteractionReplyOptions } from "discord.js";
import formatCommand from "../../../presentation/discord/commands/formatCommand.ts";
import type { TGuildCommandInteraction } from "../../../presentation/discord/commands/types.ts";
import { createNegativeMessage } from "../../../presentation/discord/message.ts";
import type { TCommandConfig, TCommandPlanHandler, TSelectedRoute } from "./config.types.ts";
import executeUseCase from "./executeUseCase.ts";
import resolveOutcome from "./resolveOutcome.ts";
import { EUseCase } from "./useCases.ts";

export default function compileGuildCommand<Outcome, Route extends TSelectedRoute>(
    config: TCommandConfig<TGuildCommandInteraction, Outcome, Route>,
): TCommandPlanHandler {
    return async (dependencies, interaction) => {
        if (!interaction.inGuild()) {
            const reply = createNegativeMessage<InteractionReplyOptions>({
                embed: { description: `${formatCommand([interaction.commandName])} is only available in servers.` },
                flags: MessageFlags.Ephemeral,
            });
            return { replies: [reply] };
        }

        const guildConfig = await executeUseCase({
            useCases: dependencies.useCases,
            useCase: EUseCase.ADMIN_GET_GUILD_CONFIG,
            input: { guildId: interaction.guildId },
        });
        const outcome = await resolveOutcome({ handling: config, interaction, useCases: dependencies.useCases });
        return config.planResponse({
            outcome,
            context: guildConfig.value,
            interaction,
        });
    };
}
