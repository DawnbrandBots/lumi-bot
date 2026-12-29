import { ComponentType } from "discord.js";
import { describe, expect, test } from "vitest";
import { mapSearchSuccessValueToMessages } from "../../../../../../src/presentation/discord/mappers/search.ts";
import { MUSIC_SEARCH_SUCCESS_VALUE } from "./root.fixtures.ts";

const MUSIC_COMPONENTS = [
    { type: ComponentType.TextDisplay, content: "### Test Music" },
    { type: ComponentType.TextDisplay, content: "-# No known source media for this song :(" },
];

export const cases = [
    {
        name: "omits the alias section when the search item has one alias",
        input: MUSIC_SEARCH_SUCCESS_VALUE,
        expected: MUSIC_COMPONENTS,
    },
    {
        name: "appends a collapsible alias section when the search item has multiple aliases",
        input: {
            ...MUSIC_SEARCH_SUCCESS_VALUE,
            searchItem: {
                ...MUSIC_SEARCH_SUCCESS_VALUE.searchItem,
                aliases: ["Test Music", "Shadow Test Music"],
            },
        },
        expected: [
            ...MUSIC_COMPONENTS,
            { type: ComponentType.Separator },
            {
                type: ComponentType.Collapsible,
                items: [
                    {
                        label: "Search aliases",
                        components: [{ type: ComponentType.TextDisplay, content: "-# Test Music, Shadow Test Music" }],
                    },
                ],
            },
        ],
    },
];

describe(mapSearchSuccessValueToMessages.name, () => {
    test.each(cases)("$name", ({ input, expected }) => {
        const components = mapSearchSuccessValueToMessages(input).reply.components[0]?.components;
        expect(components).toStrictEqual(expected);
    });
});
