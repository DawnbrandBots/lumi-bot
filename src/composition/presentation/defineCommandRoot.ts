import runCheckedCommand from "../../presentation/discord/commands/runCheckedCommand.ts";
import type {
    TCheckedInteraction,
    TCommandAccessCheck,
    TCommandRunHandler,
} from "../../presentation/discord/commands/types.ts";
import getHandlerAtRoute, { type THandlerTree } from "../utils/getHandlerAtRoute.ts";

export type TCommandRoot = (subcommandRoute: readonly string[]) => TCommandRunHandler | undefined;

export default function defineCommandRoot<const Checks extends readonly TCommandAccessCheck[]>(arg: {
    readonly accessChecks: Checks;
    readonly handlers: THandlerTree<TCommandRunHandler<NoInfer<TCheckedInteraction<Checks>>>>;
}): TCommandRoot {
    return (subcommandRoute) => {
        const run = getHandlerAtRoute(arg.handlers, subcommandRoute);
        return run && runCheckedCommand<Checks>({ accessChecks: arg.accessChecks, run });
    };
}
