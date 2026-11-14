import type { TAdminCommandOutcome } from "./admin/outcome.types.ts";
import mapAdminCommandOutcomeToMessage from "../mappers/admin/mapAdminCommandOutcomeToMessage.ts";
import runResponsePlanCommand from "./runResponsePlanCommand.ts";

export default function runAdminCommand<Dependencies, Interaction>(
    command: (dependencies: Dependencies, interaction: Interaction) => Promise<TAdminCommandOutcome>,
) {
    return runResponsePlanCommand(async (dependencies: Dependencies, interaction: Interaction) => ({
        reply: {
            message: mapAdminCommandOutcomeToMessage(await command(dependencies, interaction)),
            visibility: "private",
        },
    }));
}
