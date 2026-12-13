import { expect, test, vi } from "vitest";
import getAutocompleteRoute from "../../../../src/composition/presentation/getAutocompleteRoute.ts";

export const cases = [
    {
        name: "root option",
        input: { commandName: "search", subcommandGroup: null, subcommand: null, focusedOption: "query" },
        expected: ["search", "query"],
    },
    {
        name: "direct subcommand option",
        input: { commandName: "rooms", subcommandGroup: null, subcommand: "find", focusedOption: "query" },
        expected: ["rooms", "find", "query"],
    },
    {
        name: "grouped subcommand option",
        input: { commandName: "rooms", subcommandGroup: "admin", subcommand: "move", focusedOption: "destination" },
        expected: ["rooms", "admin", "move", "destination"],
    },
    {
        name: "command without registered autocomplete",
        input: { commandName: "plain", subcommandGroup: null, subcommand: null, focusedOption: "query" },
        expected: ["plain", "query"],
    },
    {
        name: "option without a registered handler",
        input: { commandName: "rooms", subcommandGroup: null, subcommand: "find", focusedOption: "unknown" },
        expected: ["rooms", "find", "unknown"],
    },
] as const;

test.each(cases)("$name", ({ input, expected }) => {
    const interaction = {
        commandName: input.commandName,
        options: {
            getFocused: vi.fn().mockReturnValue({ name: input.focusedOption, value: "" }),
            getSubcommand: vi.fn().mockReturnValue(input.subcommand),
            getSubcommandGroup: vi.fn().mockReturnValue(input.subcommandGroup),
        },
    };

    expect(getAutocompleteRoute(interaction)).toStrictEqual(expected);
    expect(interaction.options.getFocused).toHaveBeenCalledWith(true);
});
