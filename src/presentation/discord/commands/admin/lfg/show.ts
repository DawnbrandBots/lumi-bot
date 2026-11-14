import { EAdminCommandResultKind } from "../outcome.types.ts";
import type { TAdminCommandBase } from "../types.ts";

export const lfgShow: TAdminCommandBase<"useCases.admin.getGuildConfig", "guildId"> = async function (
    arg,
    interaction,
) {
    return {
        kind: EAdminCommandResultKind.APPLICATION_RESULT,
        result: await arg.useCases.admin.getGuildConfig({ guildId: interaction.guildId }),
    };
};
