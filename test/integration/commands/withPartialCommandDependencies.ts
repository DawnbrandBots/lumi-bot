import type { PartialDeep } from "type-fest";
import type { TCommandDependencies, TCommandRunHandler } from "../../../src/presentation/discord/commands/types.ts";

export default function withPartialCommandDependencies(
    run: TCommandRunHandler,
): TCommandRunHandler<PartialDeep<TCommandDependencies>> {
    return (dependencies, interaction) => run(dependencies as TCommandDependencies, interaction);
}
