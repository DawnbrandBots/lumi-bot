import type { ChatInputCommandInteraction } from "discord.js";
import executeResponsePlan from "../../../presentation/discord/responsePlans/executeResponsePlan.ts";
import type { TCommandConfig, TCommandContext } from "./config.types.ts";

export default async function respondToCommand<Interaction extends ChatInputCommandInteraction>(arg: {
    readonly planResponse: TCommandConfig<NoInfer<Interaction>, unknown>["planResponse"];
    readonly context: TCommandContext<NoInfer<Interaction>>;
    readonly interaction: Interaction;
    readonly outcome: unknown;
}): Promise<void> {
    const plan = arg.planResponse({
        interaction: arg.interaction,
        outcome: arg.outcome,
        context: arg.context,
    });
    await executeResponsePlan({ interaction: arg.interaction, plan });
}
