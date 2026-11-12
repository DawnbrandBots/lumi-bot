import type { PickDeep } from "type-fest";
import executeResponsePlan from "../responders/executeResponsePlan.ts";
import planLfgResponse from "../responders/planLfgResponse.ts";
import type { TLfgResponseInteraction } from "../responders/planLfgResponse.ts";
import type { TUncheckedGuildInteraction } from "./interaction.types.ts";
import type { TLfgManageFeatureCommand } from "./lfgManage/types.ts";
import { runLfgManageWithGuild } from "./runLfgManageWithGuild.ts";
import type { TCommandArgs, TCommandRunHandler } from "./types.ts";

export function runLfgManageFeatureCommand<Dependencies, Interaction>(
    command: TLfgManageFeatureCommand<Dependencies, Interaction>,
): TCommandRunHandler<
    Dependencies & PickDeep<TCommandArgs, "useCases.admin.getGuildConfig">,
    TUncheckedGuildInteraction<Interaction> & TLfgResponseInteraction
> {
    return async (dependencies, interaction) => {
        const plan = await runLfgManageWithGuild<Interaction, TLfgResponseInteraction>({
            interaction,
            run: async (guildInteraction) => {
                const configResult = await dependencies.useCases.admin.getGuildConfig({
                    guildId: guildInteraction.guildId,
                });
                return planLfgResponse({
                    guildConfig: configResult.value,
                    interaction: guildInteraction,
                    result: await command(dependencies, guildInteraction),
                });
            },
        });
        await executeResponsePlan({ interaction, plan });
    };
}
