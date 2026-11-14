import type { TBuiltCommandRunHandlerGetter } from "../../presentation/discord/commands/types.ts";
import { allCommandRegistrationData } from "../../presentation/discord/commandRegistrationData.ts";
import { COMMANDS } from "./commands.ts";
import getCommandRunHandler from "./getCommandRunHandler.ts";

const getCommand = getCommandRunHandler({ commands: COMMANDS, registrationData: allCommandRegistrationData });

/** Binds dependencies after selecting and adapting a registered command. */
export default function getBuiltCommandRunHandler<Dependencies>(
    dependencies: Dependencies,
): TBuiltCommandRunHandlerGetter {
    return (interaction) => {
        const command = getCommand(interaction);
        if (!command) return undefined;
        return async (interaction) => {
            const result: unknown = Reflect.apply(command, undefined, [dependencies, interaction]);
            await result;
        };
    };
}
