import type { TLfgCommandBase } from "./types.ts";

export const status: TLfgCommandBase<"useCases.lfg.getLfgStatus", "status"> = function (arg, input) {
    return arg.useCases.lfg.getLfgStatus({ guildId: input.interaction.guildId });
};
