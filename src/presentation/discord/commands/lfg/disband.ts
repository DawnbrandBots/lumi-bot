import ELfgCommandResultKind from "./resultKinds.ts";
import type { TLfgCommandBase } from "./types.ts";

export const disband: TLfgCommandBase<"useCases.lfg.disbandOwnedRoom", "guildId" | "user"> = async function (
    arg,
    interaction,
) {
    return {
        kind: ELfgCommandResultKind.APPLICATION_RESULT,
        result: await arg.useCases.lfg.disbandOwnedRoom({ guildId: interaction.guildId, owner: interaction.user }),
    };
};
