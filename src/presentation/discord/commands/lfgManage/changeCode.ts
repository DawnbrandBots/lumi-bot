import { LFG_CODE_OPTION_NAME, LFG_NEW_CODE_OPTION_NAME } from "../lfg/constants.ts";
import type { TLfgManageCommandBase } from "./types.ts";

export const changeCode: TLfgManageCommandBase<"useCases.lfg.changeRoomCode", "change-code"> = function (arg, input) {
    return arg.useCases.lfg.changeRoomCode({
        guildId: input.interaction.guildId,
        code: input.options[LFG_CODE_OPTION_NAME],
        newCode: input.options[LFG_NEW_CODE_OPTION_NAME],
    });
};
