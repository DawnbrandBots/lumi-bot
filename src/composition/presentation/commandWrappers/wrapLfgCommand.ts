import type { TLfgFeatureCommand } from "../../../presentation/discord/commands/lfg/types.ts";
import { runLfgFeatureCommand } from "../../../presentation/discord/commands/runLfgFeatureCommand.ts";

export default function wrapLfgCommand<Dependencies, Interaction>(arg: {
    readonly command: TLfgFeatureCommand<Dependencies, Interaction>;
    readonly route: readonly string[];
}) {
    return runLfgFeatureCommand(arg);
}
