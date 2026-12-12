import { LFG_PLAYER_OPTION_NAME } from "./constants.ts";
import type { TLfgCommandBase } from "./types.ts";

export const transfer: TLfgCommandBase<"useCases.lfg.transferOwnedRoomToPlayer", "transfer"> = function (arg, input) {
    return arg.useCases.lfg.transferOwnedRoomToPlayer({
        guildId: input.interaction.guildId,
        owner: input.interaction.user,
        target: input.options[LFG_PLAYER_OPTION_NAME],
    });
};
