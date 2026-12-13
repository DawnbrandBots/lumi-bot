import { LFG_ROLE_OPTION_NAME } from "./constants.ts";
import type { TLfgCommandBase } from "./types.ts";

export const ping: TLfgCommandBase<"useCases.lfg.pingRole"> = (arg, interaction) =>
    arg.useCases.lfg.pingRole({
        guildId: interaction.guildId,
        roleId: interaction.options.getRole(LFG_ROLE_OPTION_NAME, true).id,
        userId: interaction.user.id,
    });
