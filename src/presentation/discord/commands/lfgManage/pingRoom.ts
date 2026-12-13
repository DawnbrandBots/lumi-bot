import { LFG_CODE_OPTION_NAME } from "../lfg/constants.ts";
import type { TLfgManageCommandBase } from "./types.ts";

export const pingRoom: TLfgManageCommandBase<"useCases.lfg.pingRoom"> = function (arg, interaction) {
    return arg.useCases.lfg.pingRoom({
        guildId: interaction.guildId,
        code: interaction.options.getString(LFG_CODE_OPTION_NAME, true),
    });
};
