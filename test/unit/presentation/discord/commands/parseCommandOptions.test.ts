import registeredOptions from "../../../../../src/presentation/discord/commands/parseCommandOptions/registeredOptions.ts";
import { ApplicationCommandOptionType, type CommandInteractionOption } from "discord.js";
import { expect, test } from "vitest";
import parseCommandOptions from "../../../../../src/presentation/discord/commands/parseCommandOptions.ts";
import createCommandOptions from "../../../../utils/createCommandOptions.ts";

export const cases = [
    {
        name: "preserves null for an omitted optional option",
        input: [{ name: "terms", type: ApplicationCommandOptionType.String, value: "  sword  " }],
        expected: { kind: "PARSED", options: { terms: "  sword  ", show_response: null } },
    },
    {
        name: "preserves false",
        input: [
            { name: "terms", type: ApplicationCommandOptionType.String, value: "sword" },
            { name: "show_response", type: ApplicationCommandOptionType.Boolean, value: false },
        ],
        expected: { kind: "PARSED", options: { terms: "sword", show_response: false } },
    },
    {
        name: "collects missing and mistyped options in registration order",
        input: [{ name: "show_response", type: ApplicationCommandOptionType.String, value: "true" }],
        expected: {
            kind: "INVALID_COMMAND_OPTIONS",
            issues: [
                { name: "terms", reason: "A required value is missing." },
                { name: "show_response", reason: "Expected Boolean." },
            ],
        },
    },
] as const satisfies readonly {
    readonly name: string;
    readonly input: readonly CommandInteractionOption[];
    readonly expected: object;
}[];

test.each(cases)("$name", (entry) => {
    expect(
        parseCommandOptions({
            definitions: registeredOptions(["search"]),
            resolver: createCommandOptions(entry.input),
        }),
    ).toEqual(entry.expected);
});
