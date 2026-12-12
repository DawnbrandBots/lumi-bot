import { ApplicationCommandOptionType, type APIApplicationCommandOption } from "discord.js";
import { allCommandRegistrationData } from "../../commandRegistrationData.ts";
import type { ICommandRegistrationData } from "../types.ts";

export default function registeredOptions(route: readonly string[]): readonly APIApplicationCommandOption[] {
    const [commandName, ...subcommandRoute] = route;
    const registration: ICommandRegistrationData | undefined = allCommandRegistrationData.find(
        (command) => command.name === commandName,
    );
    if (!registration?.options?.length) {
        return [];
    }

    let options = registration.options;
    for (const name of subcommandRoute) {
        const parent = options.find((option) => option.name === name);
        if (
            parent?.type !== ApplicationCommandOptionType.Subcommand &&
            parent?.type !== ApplicationCommandOptionType.SubcommandGroup
        ) {
            return [];
        }
        options = parent.options ?? [];
    }
    return options;
}
