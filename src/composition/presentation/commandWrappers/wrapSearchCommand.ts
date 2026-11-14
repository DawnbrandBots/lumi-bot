import type { MaybePromise } from "../../../utils/types.ts";
import type TSearchCommandResult from "../../../presentation/discord/commands/search/result.ts";
import runSearchCommand from "../commands/runSearchCommand.ts";

export default function wrapSearchCommand<Dependencies, Interaction>(arg: {
    readonly command: (dependencies: Dependencies, interaction: Interaction) => MaybePromise<TSearchCommandResult>;
    readonly route: readonly string[];
}) {
    return runSearchCommand(arg.command);
}
