import type { TLfgCommandBase } from "./types.ts";

export const disband: TLfgCommandBase<"useCases.lfg.disbandOwnedRoom", "disband"> = function (arg, input) {
    return arg.useCases.lfg.disbandOwnedRoom({ guildId: input.interaction.guildId, owner: input.interaction.user });
};
