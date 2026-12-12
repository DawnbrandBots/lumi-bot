import { expect, test } from "vitest";
import registeredOptions from "../../../../../../src/presentation/discord/commands/parseCommandOptions/registeredOptions.ts";

export const cases = [
    {
        name: "selects the option definitions of a grouped admin subcommand",
        input: ["admin", "lfg", "role"],
        expected: ["action", "role"],
    },
] as const;

test.each(cases)("$name", (entry) => {
    expect(registeredOptions(entry.input).map((definition) => definition.name)).toEqual(entry.expected);
});
