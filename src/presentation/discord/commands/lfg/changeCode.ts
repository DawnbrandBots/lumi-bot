import { LFG_CODE_OPTION_NAME } from "./constants.ts";
import type { TLfgCommandBase } from "./types.ts";

export const changeCode: TLfgCommandBase<"useCases.lfg.changeOwnedRoomCode", "change-code"> = function (arg, input) {
    return arg.useCases.lfg.changeOwnedRoomCode({
        guildId: input.interaction.guildId,
        owner: input.interaction.user,
        newCode: input.options[LFG_CODE_OPTION_NAME],
    });
};
