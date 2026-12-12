import type { APIApplicationCommandOption } from "discord.js";
import runCheckedCommand from "../../presentation/discord/commands/runCheckedCommand.ts";
import type {
    TCheckedInteraction,
    TCommandAccessCheck,
    TCommandRunHandler,
    TParsedCommandRunHandler,
} from "../../presentation/discord/commands/types.ts";
import getHandlerAtRoute, { type THandler, type THandlerTree } from "../utils/getHandlerAtRoute.ts";

export type TCommandRoot = (route: {
    readonly subcommandRoute: readonly string[];
    readonly optionDefinitions: readonly APIApplicationCommandOption[];
}) => TCommandRunHandler | undefined;

export default function defineCommandRoot<
    const Checks extends readonly TCommandAccessCheck[],
    Command extends THandler,
    Options extends object,
>(arg: {
    readonly accessChecks: Checks;
    readonly commands: THandlerTree<NoInfer<Command>>;
    readonly wrapCommand: (command: Command) => TParsedCommandRunHandler<NoInfer<TCheckedInteraction<Checks>>, Options>;
}): TCommandRoot {
    return (route) => {
        const command = getHandlerAtRoute<Command>(arg.commands, route.subcommandRoute);
        return (
            command &&
            runCheckedCommand<Checks, Options>({
                optionDefinitions: route.optionDefinitions,
                accessChecks: arg.accessChecks,
                run: arg.wrapCommand(command),
            })
        );
    };
}
