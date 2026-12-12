import { LFG_CODE_OPTION_NAME } from "../lfg/constants.ts";
import type { TLfgManageCommandBase } from "./types.ts";

export const pingRoom: TLfgManageCommandBase<"useCases.lfg.pingRoom", "ping-room"> = function (arg, input) {
    return arg.useCases.lfg.pingRoom({
        guildId: input.interaction.guildId,
        code: input.options[LFG_CODE_OPTION_NAME],
    });
};
