import { LFG_MANAGE_FIRST_PLAYER_OPTION_NAME, LFG_MANAGE_SECOND_PLAYER_OPTION_NAME } from "./constants.ts";
import type { TLfgManageCommandBase } from "./types.ts";

export const swap: TLfgManageCommandBase<"useCases.lfg.swapPlayers", "swap"> = function (arg, input) {
    return arg.useCases.lfg.swapPlayers({
        guildId: input.interaction.guildId,
        firstUser: input.options[LFG_MANAGE_FIRST_PLAYER_OPTION_NAME],
        secondUser: input.options[LFG_MANAGE_SECOND_PLAYER_OPTION_NAME],
    });
};
