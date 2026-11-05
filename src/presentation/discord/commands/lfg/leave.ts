import type { TLfgCommandBase } from "./types.ts";

export const leave: TLfgCommandBase<"useCases.lfg.leaveRoom", "guildId" | "user"> = function (arg, interaction) {
    return arg.useCases.lfg.leaveRoom({ guildId: interaction.guildId, user: interaction.user });
};
