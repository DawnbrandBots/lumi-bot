import type { ICommandRegistrationData, TCommandRunHandlerGetter } from "../../presentation/discord/commands/types.ts";
import getHandlerAtRoute, { type THandler, type THandlerTree } from "../utils/getHandlerAtRoute.ts";
import getCommandRoute from "./getCommandRoute.ts";
import withParsedOptions from "./commands/withParsedOptions.ts";
import getCommandWrapper from "./getCommandRunHandler/getCommandWrapper.ts";

/** Selects a command and prepares its registered options before execution. */
export default function getCommandRunHandler(arg: {
    readonly commands: Record<string, THandlerTree<THandler>>;
    readonly registrationData: readonly ICommandRegistrationData[];
}): TCommandRunHandlerGetter {
    return (interaction) => {
        const route = getCommandRoute(interaction);
        const command = getHandlerAtRoute(arg.commands, route);
        if (!command) return undefined;
        const registrationData = arg.registrationData.find((entry) => entry.name === interaction.commandName);
        if (!registrationData) throw new Error(`Missing command registration: ${interaction.commandName}`);
        const wrapper = getCommandWrapper(interaction.commandName);
        if (!wrapper) throw new Error(`Missing command wrapper: ${interaction.commandName}`);
        const subcommandRoute = route.slice(1);
        const wrapped: unknown = Reflect.apply(wrapper, undefined, [{ command, route: subcommandRoute }]);
        if (typeof wrapped !== "function") throw new Error(`Invalid command wrapper: ${interaction.commandName}`);
        return withParsedOptions({ registrationData, route: subcommandRoute, command: wrapped as THandler });
    };
}
