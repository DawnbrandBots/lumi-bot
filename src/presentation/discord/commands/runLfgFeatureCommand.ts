import { lfgResponder } from "../responders/lfg.ts";
import type { TLfgFeatureCommand } from "./lfg/types.ts";
import type { TParsedCommandRunHandler, TGuildCommandInteraction } from "./types.ts";

export function runLfgFeatureCommand<Options extends object>(
    command: TLfgFeatureCommand<Options>,
): TParsedCommandRunHandler<TGuildCommandInteraction, Options> {
    return async (arg, input) => {
        const configResult = await arg.useCases.admin.getGuildConfig({ guildId: input.interaction.guildId });
        await lfgResponder({
            guildConfig: configResult.value,
            interaction: input.interaction,
            result: await command(arg, input),
        });
    };
}
