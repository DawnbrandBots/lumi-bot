import type { InteractionReplyOptions } from "discord.js";
import type { MaybePromise } from "../../../utils/types.ts";
import runResponsePlanCommand from "../../../presentation/discord/commands/runResponsePlanCommand.ts";

export default function runPublicCommand<Dependencies, Interaction, Outcome>(arg: {
    readonly command: (dependencies: Dependencies, interaction: Interaction) => MaybePromise<Outcome>;
    readonly mapOutcomeToMessage: (outcome: Outcome) => InteractionReplyOptions;
}) {
    return runResponsePlanCommand(async (dependencies: Dependencies, interaction: Interaction) => ({
        reply: { message: arg.mapOutcomeToMessage(await arg.command(dependencies, interaction)), visibility: "public" },
    }));
}
