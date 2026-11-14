import type { TAdminCommand } from "../../../presentation/discord/commands/admin/types.ts";
import runAdminCommand from "../../../presentation/discord/commands/runAdminCommand.ts";
import withAdminGuild from "../commands/withAdminGuild.ts";

export default function wrapAdminCommand<Dependencies, Interaction>(command: TAdminCommand<Dependencies, Interaction>) {
    return runAdminCommand(withAdminGuild(command));
}
