import type { PartialDeep } from "type-fest";
import type { TCommandDependencies, TCommandRunHandler } from "../../../src/presentation/discord/commands/types.ts";
import compileCommand from "../../../src/composition/presentation/commands/compileCommand.ts";
import type { TStoredCommandConfig } from "../../../src/composition/presentation/commands/config.types.ts";

export default function compileTestCommand(
    config: TStoredCommandConfig,
): TCommandRunHandler<PartialDeep<TCommandDependencies>> {
    const run = compileCommand(config);
    return (dependencies, interaction) => run(dependencies as TCommandDependencies, interaction);
}
