import { expect, test } from "vitest";
import valuesForEffect from "../../../../../../../../../../../../src/presentation/discord/mappers/search/mapSearchResultToMessages/success/mapSearchSuccessValueToMessages/spell/utils/spellEffectsValues/valuesForEffect.ts";
import { SPELL } from "../../../../../../spell.fixtures.ts";

test("reads the numeric values of a damage effect", () => {
    const effect = SPELL.effects.effects[0];
    if (!effect) throw new Error("Expected a damage effect fixture");
    expect(valuesForEffect(effect)).toMatchObject([{ base: 60 }]);
});
