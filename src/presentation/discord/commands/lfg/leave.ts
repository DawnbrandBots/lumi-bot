import type { TLfgCommandBase } from "./types.ts";

export const leave: TLfgCommandBase<"useCases.lfg.leaveRoom", "leave"> = function (arg, input) {
    return arg.useCases.lfg.leaveRoom({ guildId: input.interaction.guildId, user: input.interaction.user });
};
