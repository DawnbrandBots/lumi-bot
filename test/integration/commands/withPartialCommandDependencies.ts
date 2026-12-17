import type { PartialDeep } from "type-fest";
import type { TCommandPlanHandler } from "../../../src/composition/presentation/commands/config.types.ts";
import type { TCommandDependencies, TCommandRunHandler } from "../../../src/presentation/discord/commands/types.ts";
import executeResponsePlan from "../../../src/presentation/discord/responsePlans/executeResponsePlan.ts";

export default function withPartialCommandDependencies(
    prepare: TCommandPlanHandler,
): TCommandRunHandler<PartialDeep<TCommandDependencies>> {
    return async (dependencies, interaction) => {
        const plan = await prepare(dependencies as TCommandDependencies, interaction);
        await executeResponsePlan({ interaction, plan });
    };
}
