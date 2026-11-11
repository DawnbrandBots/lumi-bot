import { describe, expect, test } from "vitest";
import type { IDisciple } from "../../../../../../../../../src/domain/game/models/disciple.types.ts";
import discipleToMessage from "../../../../../../../../../src/presentation/discord/mappers/search/mapSearchResultToMessages/success/mapSearchSuccessValueToMessages/disciple.ts";
import { DISCIPLE } from "../../../disciple.fixtures.ts";

describe(discipleToMessage.name, () => {
    test.each([
        ["base", DISCIPLE],
        [
            "unlinked shadow music",
            {
                ...DISCIPLE,
                shadowMusic: {
                    ...DISCIPLE.shadowMusic,
                    url: null,
                },
            },
        ],
        [
            "with supports",
            {
                ...DISCIPLE,
                supports: [
                    { name: "Gotthold" },
                    { name: "Carina" },
                    // TODO: narrow disciple's input type once IDisciple does not use Iterable for lists anymore
                ] as IDisciple["supports"],
            },
        ],
    ])("%s", (_, disciple) => {
        expect(discipleToMessage(disciple)).toMatchSnapshot();
    });
});
