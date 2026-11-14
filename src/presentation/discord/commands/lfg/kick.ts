import ELfgCommandResultKind from "./resultKinds.ts";
import { LFG_PLAYER_OPTION_NAME } from "./constants.ts";
import type { TLfgCommandBase } from "./types.ts";

export const kick: TLfgCommandBase<"useCases.lfg.kickPlayerFromOwnedRoom", "guildId" | "user" | "options.getUser"> =
    async function (arg, interaction) {
        return {
            kind: ELfgCommandResultKind.APPLICATION_RESULT,
            result: await arg.useCases.lfg.kickPlayerFromOwnedRoom({
                guildId: interaction.guildId,
                owner: interaction.user,
                target: interaction.options.getUser(LFG_PLAYER_OPTION_NAME, true),
            }),
        };
    };
