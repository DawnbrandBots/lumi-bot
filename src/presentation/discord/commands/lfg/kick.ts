import { LFG_PLAYER_OPTION_NAME } from "./constants.ts";
import type { TLfgCommandBase } from "./types.ts";

export const kick: TLfgCommandBase<"useCases.lfg.kickPlayerFromOwnedRoom", "kick"> = function (arg, input) {
    return arg.useCases.lfg.kickPlayerFromOwnedRoom({
        guildId: input.interaction.guildId,
        owner: input.interaction.user,
        target: input.options[LFG_PLAYER_OPTION_NAME],
    });
};
