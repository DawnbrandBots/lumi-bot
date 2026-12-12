import { LFG_CODE_OPTION_NAME, LFG_PLAYER_OPTION_NAME } from "../lfg/constants.ts";
import type { TLfgManageCommandBase } from "./types.ts";

export const create: TLfgManageCommandBase<"useCases.lfg.createRoom", "create"> = function (arg, input) {
    return arg.useCases.lfg.createRoom({
        guildId: input.interaction.guildId,
        owner: input.options[LFG_PLAYER_OPTION_NAME],
        code: input.options[LFG_CODE_OPTION_NAME],
    });
};
