import type { TLfgCommandBase } from "./types.ts";

export const disband: TLfgCommandBase<"useCases.lfg.disbandOwnedRoom", "guildId" | "user"> = function (
    arg,
    interaction,
) {
    return arg.useCases.lfg.disbandOwnedRoom({ guildId: interaction.guildId, owner: interaction.user });
};
