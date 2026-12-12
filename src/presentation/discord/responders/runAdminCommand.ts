import type { TAdminCommand } from "../commands/admin/types.ts";
import type { TCommandRunHandler, TGuildCommandInteraction } from "../commands/types.ts";
import admin from "../mappers/admin.ts";

export default function runAdminCommand(command: TAdminCommand): TCommandRunHandler<TGuildCommandInteraction> {
    return async (arg, interaction) => {
        await interaction.reply(admin(await command(arg, interaction)));
    };
}
