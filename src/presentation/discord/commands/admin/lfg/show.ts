import { EAdminCommandResultKind } from "../outcome.types.ts";
import type { TAdminCommandBase } from "../types.ts";

export const lfgShow: TAdminCommandBase<"useCases.admin.getGuildConfig", "show"> = async function (arg, input) {
    return {
        kind: EAdminCommandResultKind.APPLICATION_RESULT,
        result: await arg.useCases.admin.getGuildConfig({ guildId: input.interaction.guildId }),
    };
};
