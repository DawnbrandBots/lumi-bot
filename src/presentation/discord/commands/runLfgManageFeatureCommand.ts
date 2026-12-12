import { lfgResponder } from "../responders/lfg.ts";
import type { TLfgManageFeatureCommand } from "./lfgManage/types.ts";
import type { TCommandRunHandler, TGuildCommandInteraction } from "./types.ts";

export function runLfgManageFeatureCommand(
    command: TLfgManageFeatureCommand,
): TCommandRunHandler<TGuildCommandInteraction> {
    return async (arg, interaction) => {
        const configResult = await arg.useCases.admin.getGuildConfig({ guildId: interaction.guildId });
        await lfgResponder({
            guildConfig: configResult.value,
            interaction,
            result: await command(arg, interaction),
        });
    };
}
