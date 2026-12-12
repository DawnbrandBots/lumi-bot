import runCheckedCommand from "../../presentation/discord/commands/runCheckedCommand.ts";
import type {
    TCheckedInteraction,
    TCommandAccessCheck,
    TCommandRunHandler,
} from "../../presentation/discord/commands/types.ts";
import getHandlerAtRoute, { type THandler, type THandlerTree } from "../utils/getHandlerAtRoute.ts";

export type TCommandRoot = (subcommandRoute: readonly string[]) => TCommandRunHandler | undefined;

export default function defineCommandRoot<
    const Checks extends readonly TCommandAccessCheck[],
    Command extends THandler,
>(arg: {
    readonly accessChecks: Checks;
    readonly commands: THandlerTree<NoInfer<Command>>;
    readonly wrapCommand: (command: Command) => TCommandRunHandler<NoInfer<TCheckedInteraction<Checks>>>;
}): TCommandRoot {
    return (subcommandRoute) => {
        const command = getHandlerAtRoute<Command>(arg.commands, subcommandRoute);
        return (
            command &&
            runCheckedCommand<Checks>({
                accessChecks: arg.accessChecks,
                run: arg.wrapCommand(command),
            })
        );
    };
}
