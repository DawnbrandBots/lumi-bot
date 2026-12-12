import type { TAdminCommand } from "../../../presentation/discord/commands/admin/types.ts";
import type { TCommandRunHandler } from "../../../presentation/discord/commands/types.ts";
import admin from "../../../presentation/discord/mappers/admin.ts";
import { runWithGuild } from "../../../presentation/discord/utils/runWithGuild.ts";

export default function withAdminResponse<Dependencies>(
    command: TAdminCommand<Dependencies>,
): TCommandRunHandler<Dependencies> {
    return (arg, interaction) =>
        runWithGuild({
            interaction,
            run: async (guildInteraction) => {
                await guildInteraction.reply(admin(await command(arg, guildInteraction)));
            },
        });
}
