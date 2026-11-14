import ELfgCommandResultKind from "./resultKinds.ts";
import { LFG_CODE_OPTION_NAME } from "./constants.ts";
import type { TLfgCommandBase } from "./types.ts";

export const join: TLfgCommandBase<"useCases.lfg.movePlayerToRoomByCode", "guildId" | "user" | "options.getString"> =
    async function (arg, interaction) {
        return {
            kind: ELfgCommandResultKind.APPLICATION_RESULT,
            result: await arg.useCases.lfg.movePlayerToRoomByCode({
                guildId: interaction.guildId,
                user: interaction.user,
                code: interaction.options.getString(LFG_CODE_OPTION_NAME, true),
            }),
        };
    };
