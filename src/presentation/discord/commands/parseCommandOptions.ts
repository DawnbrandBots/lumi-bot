import { ApplicationCommandOptionType, type ChatInputCommandInteraction } from "discord.js";
import type { TInvalidCommandOptions } from "./options.types.ts";
import { OPTION_GETTERS } from "./optionGetters.ts";
import type { APIApplicationCommandOption } from "discord.js";

const EXPECTED_PRIMITIVES: Readonly<Partial<Record<ApplicationCommandOptionType, string>>> = {
    [ApplicationCommandOptionType.String]: "string",
    [ApplicationCommandOptionType.Number]: "number",
    [ApplicationCommandOptionType.Integer]: "number",
    [ApplicationCommandOptionType.Boolean]: "boolean",
};

export default function parseCommandOptions<Options extends object>(arg: {
    readonly definitions: readonly APIApplicationCommandOption[];
    readonly resolver: ChatInputCommandInteraction["options"];
}): { readonly kind: "PARSED"; readonly options: Options } | TInvalidCommandOptions {
    const entries: [string, unknown][] = [];
    const issues: TInvalidCommandOptions["issues"][number][] = [];
    for (const definition of arg.definitions) {
        if (
            definition.type === ApplicationCommandOptionType.Subcommand ||
            definition.type === ApplicationCommandOptionType.SubcommandGroup
        ) {
            continue;
        }
        const supplied = arg.resolver.get(definition.name, false);
        const expected = ApplicationCommandOptionType[definition.type];
        if (supplied && supplied.type !== definition.type) {
            issues.push({ name: definition.name, reason: `Expected ${expected}.` });
            continue;
        }

        const value = OPTION_GETTERS[definition.type]({ resolver: arg.resolver, name: definition.name });
        if (value === null && definition.required) {
            issues.push({ name: definition.name, reason: "A required value is missing." });
            continue;
        }

        const primitive = EXPECTED_PRIMITIVES[definition.type];
        if (
            value !== null &&
            primitive &&
            (typeof value !== primitive ||
                (definition.type === ApplicationCommandOptionType.Integer && !Number.isInteger(value)))
        ) {
            issues.push({ name: definition.name, reason: `Expected ${expected}.` });
            continue;
        }
        entries.push([definition.name, value]);
    }
    if (issues.length > 0) {
        return { kind: "INVALID_COMMAND_OPTIONS", issues };
    }

    // The route registrations determine both the accepted names and each option's value type.
    return { kind: "PARSED", options: Object.fromEntries(entries) as Options };
}
