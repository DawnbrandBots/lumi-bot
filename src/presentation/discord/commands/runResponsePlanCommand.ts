import type { InteractionReplyOptions } from "discord.js";
import type { MaybePromise } from "../../../utils/types.ts";
import executeResponsePlan from "../responders/executeResponsePlan.ts";
import type { TResponsePlan } from "../responders/responsePlan.ts";

export default function runResponsePlanCommand<Dependencies, Interaction>(
    command: (dependencies: Dependencies, interaction: Interaction) => MaybePromise<TResponsePlan>,
): (
    dependencies: Dependencies,
    interaction: Interaction & {
        reply(message: InteractionReplyOptions): Promise<unknown>;
        followUp(message: InteractionReplyOptions): Promise<unknown>;
    },
) => Promise<void> {
    return async (dependencies, interaction) => {
        const plan = await command(dependencies, interaction);
        await executeResponsePlan({
            interaction: {
                reply: (message) => interaction.reply(message),
                followUp: (message) => interaction.followUp(message),
            },
            plan,
        });
    };
}
