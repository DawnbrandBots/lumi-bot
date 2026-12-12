import { ApplicationCommandOptionType } from "discord.js";
import { expect, test } from "vitest";
import buildRegisteredCommandTree from "../../../../../src/composition/presentation/compileCommandTree/buildRegisteredCommandTree.ts";

const show = () => ({ kind: "SHOW" });

export const cases = [
    {
        name: "nests a grouped registered subcommand",
        input: {
            node: {
                name: "admin",
                options: [
                    {
                        name: "lfg",
                        description: "LFG settings",
                        type: ApplicationCommandOptionType.SubcommandGroup,
                        options: [
                            {
                                name: "show",
                                description: "Show LFG settings",
                                type: ApplicationCommandOptionType.Subcommand,
                            },
                        ],
                    },
                ],
            },
            parentRoute: [],
            getHandler: (route: string) => (route === "admin lfg show" ? show : undefined),
        },
        expected: { lfg: { show } },
    },
] as const satisfies readonly {
    readonly name: string;
    readonly input: Parameters<typeof buildRegisteredCommandTree>[0];
    readonly expected: object;
}[];

test.each(cases)("$name", (entry) => {
    expect(buildRegisteredCommandTree(entry.input)).toEqual(entry.expected);
});
