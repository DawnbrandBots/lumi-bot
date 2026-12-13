import type { TLfgCommandBase } from "./types.ts";

export const pingRoom: TLfgCommandBase<"useCases.lfg.pingCurrentRoom"> = function (arg, interaction) {
    return arg.useCases.lfg.pingCurrentRoom({ guildId: interaction.guildId, user: interaction.user });
};
