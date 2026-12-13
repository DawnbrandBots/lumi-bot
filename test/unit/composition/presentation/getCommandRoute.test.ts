import { expect, test, vi } from "vitest";
import getCommandRoute from "../../../../src/composition/presentation/getCommandRoute.ts";

export const cases = [
    {
        name: "root command",
        input: {
            commandName: "search",
            options: {
                getSubcommandGroup: vi.fn().mockReturnValue(null),
                getSubcommand: vi.fn().mockReturnValue(null),
            },
        },
        expected: ["search"],
    },
    {
        name: "direct subcommand",
        input: {
            commandName: "lfg",
            options: { getSubcommandGroup: vi.fn().mockReturnValue(null), getSubcommand: () => "create" },
        },
        expected: ["lfg", "create"],
    },
    {
        name: "grouped subcommand",
        input: {
            commandName: "admin",
            options: { getSubcommandGroup: () => "lfg", getSubcommand: () => "show" },
        },
        expected: ["admin", "lfg", "show"],
    },
] as const;

test.each(cases)("$name", ({ input, expected }) => {
    expect(getCommandRoute(input)).toStrictEqual(expected);
});

test("rejects a subcommand group without a subcommand", () => {
    expect(() =>
        getCommandRoute({
            commandName: "admin",
            options: { getSubcommandGroup: () => "lfg", getSubcommand: vi.fn().mockReturnValue(null) },
        }),
    ).toThrow("Received a subcommand group without a subcommand");
});
