import type { ChatInputCommandInteraction } from "discord.js";
import executeResponsePlan from "../../../presentation/discord/responsePlans/executeResponsePlan.ts";
import type { TCommandContext, TCommandResponsePlanner } from "./config.types.ts";

export default async function respondToCommand<Interaction extends ChatInputCommandInteraction, Outcome>(arg: {
    readonly planResponse: TCommandResponsePlanner<NoInfer<Interaction>, NoInfer<Outcome>>;
    readonly context: TCommandContext<NoInfer<Interaction>>;
    readonly interaction: Interaction;
    readonly outcome: Outcome;
}): Promise<void> {
    const plan = arg.planResponse({
        interaction: arg.interaction,
        outcome: arg.outcome,
        context: arg.context,
    });
    await executeResponsePlan({ interaction: arg.interaction, plan });
}
