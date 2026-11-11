import type { PickDeep } from "type-fest";
import lfgResponder, { type TLfgResponseInteraction } from "../responders/lfgResponder.ts";
import type { TUncheckedGuildInteraction } from "./interaction.types.ts";
import type { TLfgFeatureCommand } from "./lfg/types.ts";
import { runLfgWithGuild } from "./runLfgWithGuild.ts";
import type { TCommandArgs, TCommandRunHandler } from "./types.ts";

export function runLfgFeatureCommand<Dependencies, Interaction>(
    command: TLfgFeatureCommand<Dependencies, Interaction>,
): TCommandRunHandler<
    Dependencies & PickDeep<TCommandArgs, "useCases.admin.getGuildConfig">,
    TUncheckedGuildInteraction<Interaction> & TLfgResponseInteraction
> {
    return (arg, interaction) =>
        runLfgWithGuild<Interaction, TLfgResponseInteraction>({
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
