import { LFG_CODE_OPTION_NAME } from "./constants.ts";
import type { TLfgCommandBase } from "./types.ts";

export const join: TLfgCommandBase<"useCases.lfg.movePlayerToRoomByCode", "join"> = function (arg, input) {
    return arg.useCases.lfg.movePlayerToRoomByCode({
        guildId: input.interaction.guildId,
        user: input.interaction.user,
        code: input.options[LFG_CODE_OPTION_NAME],
    });
};
