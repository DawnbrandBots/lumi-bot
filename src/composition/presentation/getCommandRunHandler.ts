import registeredOptions from "../../presentation/discord/commands/parseCommandOptions/registeredOptions.ts";
import type { TCommandRunHandlerGetter } from "../../presentation/discord/commands/types.ts";
import type { TCommandRoot } from "./defineCommandRoot.ts";
import getCommandRoute from "./getCommandRoute.ts";

export default function getCommandRunHandler(
    commands: Readonly<Record<string, TCommandRoot>>,
): TCommandRunHandlerGetter {
    return (interaction) => {
        const route = getCommandRoute(interaction);
        const [commandName, ...subcommandRoute] = route;
        return commandName && Object.hasOwn(commands, commandName)
            ? commands[commandName]?.({ subcommandRoute, optionDefinitions: registeredOptions(route) })
            : undefined;
    };
}
