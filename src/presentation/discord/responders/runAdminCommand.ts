import type { TAdminCommand } from "../commands/admin/types.ts";
import type { TParsedCommandRunHandler, TGuildCommandInteraction } from "../commands/types.ts";
import admin from "../mappers/admin.ts";

export default function runAdminCommand<Options extends object>(
    command: TAdminCommand<Options>,
): TParsedCommandRunHandler<TGuildCommandInteraction, Options> {
    return async (arg, input) => {
        await input.interaction.reply(admin(await command(arg, input)));
    };
}
