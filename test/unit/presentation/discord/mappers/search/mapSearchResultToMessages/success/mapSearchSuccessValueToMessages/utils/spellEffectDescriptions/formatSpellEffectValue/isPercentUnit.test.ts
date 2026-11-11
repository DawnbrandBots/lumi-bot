import { expect, test } from "vitest";
import isPercentUnit from "../../../../../../../../../../../../src/presentation/discord/mappers/search/mapSearchResultToMessages/success/mapSearchSuccessValueToMessages/utils/spellEffectDescriptions/formatSpellEffectValue/isPercentUnit.ts";

test.each([
    { unit: { kind: "FIXED" }, expected: false },
    { unit: { kind: "PERCENT", stat: "ATK" }, expected: true },
] as const)("identifies $unit.kind units", (arg) => {
    expect(isPercentUnit(arg.unit)).toBe(arg.expected);
});
