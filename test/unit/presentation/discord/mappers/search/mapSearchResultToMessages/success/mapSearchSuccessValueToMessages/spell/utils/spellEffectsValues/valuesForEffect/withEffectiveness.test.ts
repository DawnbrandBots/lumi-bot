import { expect, test } from "vitest";
import withEffectiveness from "../../../../../../../../../../../../../src/presentation/discord/mappers/search/mapSearchResultToMessages/success/mapSearchSuccessValueToMessages/spell/utils/spellEffectsValues/valuesForEffect/withEffectiveness.ts";
import { SPELL } from "../../../../../../../spell.fixtures.ts";

test("creates the base value for an effect", () => {
    const effect = SPELL.effects.effects[0];
    if (!effect) throw new Error("Expected a damage effect fixture");
    expect(withEffectiveness(effect)).toMatchObject([{ base: 60 }]);
});
