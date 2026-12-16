import type { ChatInputCommandInteraction } from "discord.js";
import type { TAdminGuildConfig } from "../../../application/admin/types.ts";
import type { TCommandRunHandler } from "../../../presentation/discord/commands/types.ts";
import executeResponsePlan from "../../../presentation/discord/responsePlans/executeResponsePlan.ts";
import type { TCommandConfig, TStoredCommandConfig, TSelectedRoute } from "./config.types.ts";
import executeUseCase from "./executeUseCase.ts";
import resolveOutcome from "./resolveOutcome.ts";

export default function compileCommand(config: TStoredCommandConfig): TCommandRunHandler {
    return async (dependencies, interaction) => {
        for (const check of config.accessChecks) {
            const access = check(interaction);
            if (!access.allowed) {
                await executeResponsePlan({ interaction, plan: { replies: [access.reply] } });
                return;
            }
        }

        // Configs are checked when declared. After access checks, each mapper sees the
        // interaction it requires, and the planner receives the outcome from that same config.
        const checked = config as
            | TCommandConfig<ChatInputCommandInteraction, unknown, undefined, TSelectedRoute>
            | TCommandConfig<ChatInputCommandInteraction, unknown, TAdminGuildConfig | null, TSelectedRoute>;
        const context = checked.responseContext
            ? (
                  await executeUseCase({
                      useCases: dependencies.useCases,
                      useCase: checked.responseContext.useCase,
                      input: checked.responseContext.argumentMapper(interaction),
                  })
              ).value
            : undefined;
        const outcome = await resolveOutcome({ handling: checked, interaction, useCases: dependencies.useCases });
        const plan = checked.responseContext
            ? checked.planResponse({ interaction, outcome, context: context ?? null })
            : checked.planResponse({ interaction, outcome, context: undefined });
        await executeResponsePlan({ interaction, plan });
    };
}
