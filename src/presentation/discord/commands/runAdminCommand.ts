import type { TAdminCommandOutcome } from "./admin/outcome.types.ts";
import admin from "../mappers/admin.ts";
import runResponsePlanCommand from "./runResponsePlanCommand.ts";

export default function runAdminCommand<Dependencies, Interaction>(
    command: (dependencies: Dependencies, interaction: Interaction) => Promise<TAdminCommandOutcome>,
) {
    return runResponsePlanCommand(async (dependencies: Dependencies, interaction: Interaction) => ({
        reply: {
            message: admin(await command(dependencies, interaction)),
            visibility: "private",
        },
    }));
}
