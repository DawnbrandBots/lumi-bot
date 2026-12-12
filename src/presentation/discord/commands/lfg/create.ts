import { LFG_CODE_OPTION_NAME } from "./constants.ts";
import type { TLfgCommandBase } from "./types.ts";

export const create: TLfgCommandBase<"useCases.lfg.createRoom", "create"> = function (arg, input) {
    return arg.useCases.lfg.createRoom({
        guildId: input.interaction.guildId,
        owner: input.interaction.user,
        code: input.options[LFG_CODE_OPTION_NAME],
    });
};
