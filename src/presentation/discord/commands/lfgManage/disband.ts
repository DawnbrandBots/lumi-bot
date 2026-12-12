import { LFG_CODE_OPTION_NAME } from "../lfg/constants.ts";
import type { TLfgManageCommandBase } from "./types.ts";

export const disband: TLfgManageCommandBase<"useCases.lfg.disbandRoom", "disband"> = function (arg, input) {
    return arg.useCases.lfg.disbandRoom({
        guildId: input.interaction.guildId,
        code: input.options[LFG_CODE_OPTION_NAME],
    });
};
