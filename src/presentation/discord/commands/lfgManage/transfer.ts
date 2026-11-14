import ELfgCommandResultKind from "../lfg/resultKinds.ts";
import { LFG_CODE_OPTION_NAME, LFG_PLAYER_OPTION_NAME } from "../lfg/constants.ts";
import type { TLfgManageCommandBase } from "./types.ts";

export const transfer: TLfgManageCommandBase<
    "useCases.lfg.transferRoomToPlayer",
    "guildId" | "options.getUser" | "options.getString"
> = async function (arg, interaction) {
    return {
        kind: ELfgCommandResultKind.APPLICATION_RESULT,
        result: await arg.useCases.lfg.transferRoomToPlayer({
            guildId: interaction.guildId,
            code: interaction.options.getString(LFG_CODE_OPTION_NAME, true),
            target: interaction.options.getUser(LFG_PLAYER_OPTION_NAME, true),
        }),
    };
};
