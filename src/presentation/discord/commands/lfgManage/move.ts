import { LFG_CODE_OPTION_NAME, LFG_PLAYER_OPTION_NAME } from "../lfg/constants.ts";
import type { TLfgManageCommandBase } from "./types.ts";

export const move: TLfgManageCommandBase<"useCases.lfg.movePlayerToRoomByCode", "move"> = function (arg, input) {
    return arg.useCases.lfg.movePlayerToRoomByCode({
        guildId: input.interaction.guildId,
        user: input.options[LFG_PLAYER_OPTION_NAME],
        code: input.options[LFG_CODE_OPTION_NAME],
    });
};
