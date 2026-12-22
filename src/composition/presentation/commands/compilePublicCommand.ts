import type { ChatInputCommandInteraction } from "discord.js";
import type { TCommandConfig, TCommandPlanHandler, TSelectedRoute } from "./config.types.ts";
import resolveOutcome from "./resolveOutcome.ts";

export default function compilePublicCommand<Outcome, Route extends TSelectedRoute>(
    config: TCommandConfig<ChatInputCommandInteraction, Outcome, Route>,
): TCommandPlanHandler {
    return async (dependencies, interaction) => {
        const outcome = await resolveOutcome({ handling: config, interaction, useCases: dependencies.useCases });
        return config.planResponse({ outcome, context: undefined, interaction });
    };
}
