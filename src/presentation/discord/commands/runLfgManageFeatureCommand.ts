import type { PickDeep } from "type-fest";
import { lfgResponder } from "../responders/lfg.ts";
import type { TLfgManageFeatureCommand } from "./lfgManage/types.ts";
import { runLfgManageWithGuild } from "./runLfgManageWithGuild.ts";
import type { TCommandArgs, TCommandRunHandler } from "./types.ts";

export function runLfgManageFeatureCommand<Dependencies>(
    command: TLfgManageFeatureCommand<Dependencies>,
): TCommandRunHandler<Dependencies & PickDeep<TCommandArgs, "useCases.admin.getGuildConfig">> {
    return (arg, interaction) =>
        runLfgManageWithGuild({
            interaction,
            run: async (guildInteraction) => {
                const configResult = await arg.useCases.admin.getGuildConfig({ guildId: guildInteraction.guildId });
                await lfgResponder({
                    guildConfig: configResult.value,
                    interaction: guildInteraction,
                    result: await command(arg, guildInteraction),
                });
            },
        });
}
