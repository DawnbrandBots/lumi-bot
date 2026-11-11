import { expect, test } from "vitest";
import formatInnerTableRows from "../../../../../../../../../../../src/presentation/discord/mappers/search/mapSearchResultToMessages/success/mapSearchSuccessValueToMessages/spell/formatSpellValues/formatInnerTableRows.ts";

test("labels the first value and marks non-scaling later levels", () => {
    expect(
        formatInnerTableRows({
            values: [[{ base: 5, scalesWithLevel: false, toLevel: () => 5 }]],
            levelsRow: [1, 2],
            indexFormat: (index) => `${index}.`,
        }),
    ).toEqual([["1.", 5, "."]]);
});
