import type { TCommandRunHandler } from "../../presentation/discord/commands/types.ts";
import getHandlerAtRoute, { type THandlerTree } from "../utils/getHandlerAtRoute.ts";
import type { TCommandRoute } from "./getCommandRoute.ts";

/** Creates a getter for the raw run handler matching a command route. */
export default function getCommandRunHandler(commands: Record<string, THandlerTree<TCommandRunHandler>>) {
    return (route: TCommandRoute) => getHandlerAtRoute(commands, route);
}
