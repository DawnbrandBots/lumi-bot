import type { TAdminCommand } from "../../../presentation/discord/commands/admin/types.ts";
import type { TCommandRunHandler } from "../../../presentation/discord/commands/types.ts";
import { runWithGuild } from "../../../presentation/discord/utils/runWithGuild.ts";

export default function withAdminResponse<Dependencies>(
    command: TAdminCommand<Dependencies>,
): TCommandRunHandler<Dependencies> {
    return (arg, interaction) =>
        runWithGuild({
            interaction,
            run: async (guildInteraction) => {
                await guildInteraction.reply(await command(arg, guildInteraction));
            },
        });
}
