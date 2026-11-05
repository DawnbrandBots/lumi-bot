import type { PickDeep } from "type-fest";
import { lfgResponder } from "../responders/lfg.ts";
import type { TLfgFeatureCommand } from "./lfg/types.ts";
import { runLfgWithGuild } from "./runLfgWithGuild.ts";
import type { TCommandArgs, TCommandRunHandler } from "./types.ts";

export function runLfgFeatureCommand<Dependencies>(
    command: TLfgFeatureCommand<Dependencies>,
): TCommandRunHandler<Dependencies & PickDeep<TCommandArgs, "useCases.admin.getGuildConfig">> {
    return (arg, interaction) =>
        runLfgWithGuild({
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
