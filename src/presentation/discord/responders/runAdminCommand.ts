import { runWithAdminPermission } from "../commands/admin/runWithAdminPermission.ts";
import type { TAdminCommand } from "../commands/admin/types.ts";
import type { TCommandRunHandler } from "../commands/types.ts";
import admin from "../mappers/admin.ts";

export default function runAdminCommand(command: TAdminCommand): TCommandRunHandler {
    return async (arg, interaction) => {
        const outcome = await runWithAdminPermission({
            interaction,
            run: (guildInteraction) => command(arg, guildInteraction),
        });
        await interaction.reply(admin(outcome));
    };
}
