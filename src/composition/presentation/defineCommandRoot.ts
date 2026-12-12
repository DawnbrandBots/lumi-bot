import type { MaybePromise } from "../../utils/types.ts";
import type { TCommandInput } from "../../presentation/discord/commands/options.types.ts";
import type { APIApplicationCommandOption } from "discord.js";
import runCheckedCommand from "../../presentation/discord/commands/runCheckedCommand.ts";
import type {
    TCheckedInteraction,
    TCommandAccessCheck,
    TCommandRunHandler,
    TCommandDependencies,
    TOutcomeResponder,
} from "../../presentation/discord/commands/types.ts";
import getHandlerAtRoute, { type THandlerTree } from "../utils/getHandlerAtRoute.ts";

export type TCommandRoot = (route: {
    readonly subcommandRoute: readonly string[];
    readonly optionDefinitions: readonly APIApplicationCommandOption[];
}) => TCommandRunHandler | undefined;

export default function defineCommandRoot<
    const Checks extends readonly TCommandAccessCheck[],
    Options extends object,
    Outcome,
>(arg: {
    readonly accessChecks: Checks;
    readonly commands: THandlerTree<
        (
            dependencies: TCommandDependencies,
            input: TCommandInput<NoInfer<TCheckedInteraction<Checks>>, Options>,
        ) => MaybePromise<NoInfer<Outcome>>
    >;
    readonly respond: TOutcomeResponder<NoInfer<TCheckedInteraction<Checks>>, Outcome>;
}): TCommandRoot {
    return (route) => {
        const command = getHandlerAtRoute(arg.commands, route.subcommandRoute);
        return (
            command &&
            runCheckedCommand<Checks, Options>({
                optionDefinitions: route.optionDefinitions,
                accessChecks: arg.accessChecks,
                run: async (dependencies, input) => {
                    const outcome = await command(dependencies, input);
                    await arg.respond({ dependencies, interaction: input.interaction, outcome });
                },
            })
        );
    };
}
