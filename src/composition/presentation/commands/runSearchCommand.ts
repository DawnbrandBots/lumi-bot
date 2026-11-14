import type { MaybePromise } from "../../../utils/types.ts";
import type TSearchCommandResult from "../../../presentation/discord/commands/search/result.ts";
import runResponsePlanCommand from "../../../presentation/discord/commands/runResponsePlanCommand.ts";
import planSearchResponse from "./runSearchCommand/planSearchResponse.ts";

export default function runSearchCommand<Dependencies, Interaction>(
    command: (dependencies: Dependencies, interaction: Interaction) => MaybePromise<TSearchCommandResult>,
) {
    return runResponsePlanCommand(async (dependencies: Dependencies, interaction: Interaction) =>
        planSearchResponse(await command(dependencies, interaction)),
    );
}
