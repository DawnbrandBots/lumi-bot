import { LFG_CODE_OPTION_NAME, LFG_PLAYER_OPTION_NAME } from "../lfg/constants.ts";
import type { TLfgManageCommandBase } from "./types.ts";

export const transfer: TLfgManageCommandBase<"useCases.lfg.transferRoomToPlayer", "transfer"> = function (arg, input) {
    return arg.useCases.lfg.transferRoomToPlayer({
        guildId: input.interaction.guildId,
        code: input.options[LFG_CODE_OPTION_NAME],
        target: input.options[LFG_PLAYER_OPTION_NAME],
    });
};
