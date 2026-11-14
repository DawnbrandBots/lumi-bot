import ELfgCommandResultKind from "./resultKinds.ts";
import type { TLfgCommandBase } from "./types.ts";

export const leave: TLfgCommandBase<"useCases.lfg.leaveRoom", "guildId" | "user"> = async function (arg, interaction) {
    return {
        kind: ELfgCommandResultKind.APPLICATION_RESULT,
        result: await arg.useCases.lfg.leaveRoom({ guildId: interaction.guildId, user: interaction.user }),
    };
};
