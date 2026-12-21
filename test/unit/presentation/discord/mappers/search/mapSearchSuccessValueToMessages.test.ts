import { ComponentType } from "discord.js";
import { describe, expect, test } from "vitest";
import { mapSearchSuccessValueToMessages } from "../../../../../../src/presentation/discord/mappers/search.ts";
import { MUSIC_SEARCH_SUCCESS_VALUE } from "./root.fixtures.ts";

const SEARCH_ALIASES_PREFIX = "Search aliases:";

describe(mapSearchSuccessValueToMessages.name, () => {
    test.each([
        ["without alias text when the search item has one alias", MUSIC_SEARCH_SUCCESS_VALUE, undefined],
        [
            "with alias text when the search item has multiple aliases",
            {
                ...MUSIC_SEARCH_SUCCESS_VALUE,
                searchItem: {
                    ...MUSIC_SEARCH_SUCCESS_VALUE.searchItem,
                    aliases: ["Test Music", "Shadow Test Music"],
                },
            },
            {
                type: ComponentType.TextDisplay,
                content: `-# ${SEARCH_ALIASES_PREFIX} Test Music, Shadow Test Music`,
            },
        ],
    ])("%s", (_, value, expectedAliases) => {
        const aliases = mapSearchSuccessValueToMessages(value).reply.components[0]?.components.find(
            (component) =>
                component.type === ComponentType.TextDisplay &&
                component.content.startsWith(`-# ${SEARCH_ALIASES_PREFIX}`),
        );
        expect(aliases).toEqual(expectedAliases);
    });
});
