import mapAdminResultToMessage from "../../../mappers/admin/mapAdminResultToMessage.ts";
import type { TAdminCommandBase } from "../types.ts";

export const lfgShow: TAdminCommandBase<"useCases.admin.getGuildConfig", "guildId"> = async function (
    arg,
    interaction,
) {
    return mapAdminResultToMessage(await arg.useCases.admin.getGuildConfig({ guildId: interaction.guildId }));
};
