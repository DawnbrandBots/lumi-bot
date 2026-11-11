import { expect, test } from "vitest";
import formatSpellValues from "../../../../../../../../../../src/presentation/discord/mappers/search/mapSearchResultToMessages/success/mapSearchSuccessValueToMessages/spell/formatSpellValues.ts";
import spellEffectsValues from "../../../../../../../../../../src/presentation/discord/mappers/search/mapSearchResultToMessages/success/mapSearchSuccessValueToMessages/spell/utils/spellEffectsValues.ts";
import { SPELL } from "../../../../spell.fixtures.ts";

test("creates one values field for a spell without a disciple", () => {
    const valueContainingBase: unknown = expect.stringContaining("60");
    expect(formatSpellValues({ spell: SPELL, values: spellEffectsValues(SPELL) })).toEqual([
        {
            name: "Effects' values by level",
            value: valueContainingBase,
        },
    ]);
});
