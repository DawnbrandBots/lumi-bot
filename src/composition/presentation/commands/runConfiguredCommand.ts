import type { ChatInputCommandInteraction } from "discord.js";
import type { TCommandDependencies } from "../../../presentation/discord/commands/types.ts";
import executeResponsePlan from "../../../presentation/discord/responsePlans/executeResponsePlan.ts";
import type { TCommandConfig, TCommandContext, TSelectedRoute } from "./config.types.ts";
import resolveOutcome from "./resolveOutcome.ts";

export default async function runConfiguredCommand<Interaction extends ChatInputCommandInteraction>(arg: {
    readonly config: TCommandConfig<NoInfer<Interaction>, unknown, TSelectedRoute>;
    readonly context: TCommandContext<NoInfer<Interaction>>;
    readonly dependencies: TCommandDependencies;
    readonly interaction: Interaction;
}): Promise<void> {
    const outcome = await resolveOutcome<Interaction>({
        handling: arg.config,
        interaction: arg.interaction,
        useCases: arg.dependencies.useCases,
    });
    const plan = arg.config.planResponse({ interaction: arg.interaction, outcome, context: arg.context });
    await executeResponsePlan({ interaction: arg.interaction, plan });
}
