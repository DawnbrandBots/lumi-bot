import { LFG_ROLE_OPTION_NAME } from "./constants.ts";
import type { TLfgCommandBase } from "./types.ts";

export const ping: TLfgCommandBase<"useCases.lfg.pingRole", "ping"> = (arg, input) =>
    arg.useCases.lfg.pingRole({
        guildId: input.interaction.guildId,
        roleId: input.options[LFG_ROLE_OPTION_NAME].id,
        userId: input.interaction.user.id,
    });
