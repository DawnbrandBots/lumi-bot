import type { ChatInputCommandInteraction } from "discord.js";
import type { TCommandRunHandler } from "../../../presentation/discord/commands/types.ts";
import type { TCommandConfig, TSelectedRoute } from "./config.types.ts";
import resolveOutcome from "./resolveOutcome.ts";
import respondToCommand from "./respondToCommand.ts";

export default function compilePublicCommand<Outcome, Route extends TSelectedRoute>(
    config: TCommandConfig<ChatInputCommandInteraction, Outcome, Route>,
): TCommandRunHandler {
    return async (dependencies, interaction) => {
        const outcome = await resolveOutcome({ handling: config, interaction, useCases: dependencies.useCases });
        await respondToCommand({ planResponse: config.planResponse, outcome, context: undefined, interaction });
    };
}
