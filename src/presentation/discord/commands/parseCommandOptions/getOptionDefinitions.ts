import { ApplicationCommandOptionType, type APIApplicationCommandOption } from "discord.js";

export default function getOptionDefinitions(arg: {
    readonly registrationData: { readonly options?: readonly APIApplicationCommandOption[] };
    readonly route?: readonly string[];
}): readonly APIApplicationCommandOption[] {
    let options = arg.registrationData.options ?? [];
    for (const segment of arg.route ?? []) {
        const definition = options.find((option) => option.name === segment);
        if (
            !definition ||
            (definition.type !== ApplicationCommandOptionType.Subcommand &&
                definition.type !== ApplicationCommandOptionType.SubcommandGroup)
        ) {
            throw new Error(`Unknown command route: ${segment}`);
        }
        options = "options" in definition ? (definition.options ?? []) : [];
    }
    return options;
}
