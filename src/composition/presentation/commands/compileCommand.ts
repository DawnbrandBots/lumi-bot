import type { ChatInputCommandInteraction } from "discord.js";
import checkGuildAccess from "../../../presentation/discord/commands/checkGuildAccess.ts";
import type { TCommandRunHandler, TGuildCommandInteraction } from "../../../presentation/discord/commands/types.ts";
import executeResponsePlan from "../../../presentation/discord/responsePlans/executeResponsePlan.ts";
import type { TCommandConfig, TSelectedRoute, TStoredCommandConfig } from "./config.types.ts";
import executeUseCase from "./executeUseCase.ts";
import { EUseCase } from "./useCases.ts";
import runConfiguredCommand from "./runConfiguredCommand.ts";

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

        const access = checkGuildAccess(interaction);
        if (!access.allowed) {
            await executeResponsePlan({ interaction, plan: { replies: [access.reply] } });
            return;
        }

        const guildConfig = await executeUseCase({
            useCases: dependencies.useCases,
            useCase: EUseCase.ADMIN_GET_GUILD_CONFIG,
            input: { guildId: access.interaction.guildId },
        });
        await runConfiguredCommand({
            config: config as TGuildConfig,
            context: guildConfig.value,
            dependencies,
            interaction: access.interaction,
        });
    };
}
