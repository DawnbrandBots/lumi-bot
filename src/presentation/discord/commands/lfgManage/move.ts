import ELfgCommandResultKind from "../lfg/resultKinds.ts";
import { LFG_CODE_OPTION_NAME, LFG_PLAYER_OPTION_NAME } from "../lfg/constants.ts";
import type { TLfgManageCommandBase } from "./types.ts";

export const move: TLfgManageCommandBase<
    "useCases.lfg.movePlayerToRoomByCode",
    "guildId" | "options.getUser" | "options.getString"
> = async function (arg, interaction) {
    return {
        kind: ELfgCommandResultKind.APPLICATION_RESULT,
        result: await arg.useCases.lfg.movePlayerToRoomByCode({
            guildId: interaction.guildId,
            user: interaction.options.getUser(LFG_PLAYER_OPTION_NAME, true),
            code: interaction.options.getString(LFG_CODE_OPTION_NAME, true),
        }),
    };
};
