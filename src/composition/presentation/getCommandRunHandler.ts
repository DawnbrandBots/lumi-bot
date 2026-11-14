import type { ICommandRegistrationData, TCommandRunHandlerGetter } from "../../presentation/discord/commands/types.ts";
import getHandlerAtRoute, { type THandler, type THandlerTree } from "../utils/getHandlerAtRoute.ts";
import getCommandRoute from "./getCommandRoute.ts";
import withParsedOptions from "./commands/withParsedOptions.ts";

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
        return withParsedOptions({ registrationData, route: route.slice(1), command });
    };
}
