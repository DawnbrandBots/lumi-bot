import type { MaybePromise } from "../../../utils/types.ts";
import type TSearchCommandResult from "../../../presentation/discord/commands/search/result.ts";
import runResponsePlanCommand from "../../../presentation/discord/commands/runResponsePlanCommand.ts";
import mapSearchCommandResultToMessages from "../../../presentation/discord/mappers/search/mapSearchCommandResultToMessages.ts";

export default function runSearchCommand<Dependencies, Interaction>(
    command: (dependencies: Dependencies, interaction: Interaction) => MaybePromise<TSearchCommandResult>,
) {
    return runResponsePlanCommand(async (dependencies: Dependencies, interaction: Interaction) => {
        const outcome = await command(dependencies, interaction);
        const messages = mapSearchCommandResultToMessages(outcome);
        const visibility = outcome.showResponse ? "public" : "private";
        return {
            reply: { message: messages.reply, visibility },
            followUps: messages.followUps?.map((message) => ({ message, visibility })),
        };
    });
}
