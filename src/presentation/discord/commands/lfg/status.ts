import type { TLfgCommandBase } from "./types.ts";

export const status: TLfgCommandBase<"useCases.lfg.getLfgStatus", "guildId"> = function (arg, interaction) {
    return arg.useCases.lfg.getLfgStatus({ guildId: interaction.guildId });
};
