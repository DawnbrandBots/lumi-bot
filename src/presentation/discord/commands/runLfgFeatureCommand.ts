import type { PickDeep } from "type-fest";
import executeResponsePlan from "../responders/executeResponsePlan.ts";
import planLfgResponse from "../responders/planLfgResponse.ts";
import type { TLfgResponseInteraction } from "../responders/planLfgResponse.ts";
import type { TUncheckedGuildInteraction } from "./interaction.types.ts";
import type { TLfgFeatureCommand } from "./lfg/types.ts";
import { runLfgWithGuild } from "./runLfgWithGuild.ts";
import type { TCommandArgs, TCommandRunHandler } from "./types.ts";
import { LFG_STATUS_SUBCOMMAND_NAME } from "./lfg/constants.ts";
import { SHOW_RESPONSE_OPTION_NAME } from "./constants.ts";

export function runLfgFeatureCommand<Dependencies, Interaction>(arg: {
    readonly command: TLfgFeatureCommand<Dependencies, Interaction>;
    readonly route?: readonly string[];
}): TCommandRunHandler<
    Dependencies & PickDeep<TCommandArgs, "useCases.admin.getGuildConfig">,
    TUncheckedGuildInteraction<Interaction> & TLfgResponseInteraction
> {
    return async (dependencies, interaction) => {
        const plan = await runLfgWithGuild<Interaction, TLfgResponseInteraction>({
            interaction,
            run: async (guildInteraction) => {
                const configResult = await dependencies.useCases.admin.getGuildConfig({
                    guildId: guildInteraction.guildId,
                });
                return planLfgResponse({
                    guildConfig: configResult.value,
                    interaction: guildInteraction,
                    result: await arg.command(dependencies, guildInteraction),
                    showResponse:
                        arg.route?.[0] === LFG_STATUS_SUBCOMMAND_NAME &&
                        guildInteraction.options?.getBoolean(SHOW_RESPONSE_OPTION_NAME, false) === true,
                });
            },
        });
        await executeResponsePlan({ interaction, plan });
    };
}
