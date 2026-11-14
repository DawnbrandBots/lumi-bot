import ELfgCommandResultKind from "./resultKinds.ts";
import type { TLfgCommandBase } from "./types.ts";

export const status: TLfgCommandBase<"useCases.lfg.getLfgStatus", "guildId"> = async function (arg, interaction) {
    return {
        kind: ELfgCommandResultKind.APPLICATION_RESULT,
        result: await arg.useCases.lfg.getLfgStatus({ guildId: interaction.guildId }),
    };
};
