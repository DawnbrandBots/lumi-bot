import type { TLfgManageFeatureCommand } from "../../../presentation/discord/commands/lfgManage/types.ts";
import { runLfgManageFeatureCommand } from "../../../presentation/discord/commands/runLfgManageFeatureCommand.ts";

export default function wrapLfgManageCommand<Dependencies, Interaction>(arg: {
    readonly command: TLfgManageFeatureCommand<Dependencies, Interaction>;
    readonly route: readonly string[];
}) {
    return runLfgManageFeatureCommand(arg.command);
}
