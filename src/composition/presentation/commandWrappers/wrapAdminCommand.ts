import type { TAdminCommand } from "../../../presentation/discord/commands/admin/types.ts";
import runAdminCommand from "../../../presentation/discord/commands/runAdminCommand.ts";
import withAdminGuild from "../commands/withAdminGuild.ts";

export default function wrapAdminCommand<Dependencies, Interaction>(arg: {
    readonly command: TAdminCommand<Dependencies, Interaction>;
    readonly route: readonly string[];
}) {
    return runAdminCommand(withAdminGuild(arg.command));
}
