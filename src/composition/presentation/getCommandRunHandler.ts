import type { TCommandRunHandlerGetter } from "../../presentation/discord/commands/types.ts";
import type { TCommandRoot } from "./defineCommandRoot.ts";
import getCommandRoute from "./getCommandRoute.ts";

export default function getCommandRunHandler(
    commands: Readonly<Record<string, TCommandRoot>>,
): TCommandRunHandlerGetter {
    return (interaction) => {
        const [commandName, ...subcommandRoute] = getCommandRoute(interaction);
        return commandName && Object.hasOwn(commands, commandName)
            ? commands[commandName]?.(subcommandRoute)
            : undefined;
    };
}
