import type { TLfgCommandBase } from "./types.ts";

export const pingRoom: TLfgCommandBase<"useCases.lfg.pingCurrentRoom", "ping-room"> = function (arg, input) {
    return arg.useCases.lfg.pingCurrentRoom({ guildId: input.interaction.guildId, user: input.interaction.user });
};
