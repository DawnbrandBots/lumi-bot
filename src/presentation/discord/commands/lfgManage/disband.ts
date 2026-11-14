import ELfgCommandResultKind from "../lfg/resultKinds.ts";
import { LFG_CODE_OPTION_NAME } from "../lfg/constants.ts";
import type { TLfgManageCommandBase } from "./types.ts";

export const disband: TLfgManageCommandBase<"useCases.lfg.disbandRoom", "guildId" | "options.getString"> =
    async function (arg, interaction) {
        return {
            kind: ELfgCommandResultKind.APPLICATION_RESULT,
            result: await arg.useCases.lfg.disbandRoom({
                guildId: interaction.guildId,
                code: interaction.options.getString(LFG_CODE_OPTION_NAME, true),
            }),
        };
    };
