import { LFG_PLAYER_OPTION_NAME } from "../lfg/constants.ts";
import type { TLfgManageCommandBase } from "./types.ts";

export const kick: TLfgManageCommandBase<"useCases.lfg.kickPlayerFromRoom", "kick"> = function (arg, input) {
    return arg.useCases.lfg.kickPlayerFromRoom({
        guildId: input.interaction.guildId,
        target: input.options[LFG_PLAYER_OPTION_NAME],
    });
};
