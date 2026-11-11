import { expect, test } from "vitest";
import formatSpellEffectValue from "../../../../../../../../../../../src/presentation/discord/mappers/search/mapSearchResultToMessages/success/mapSearchSuccessValueToMessages/utils/spellEffectDescriptions/formatSpellEffectValue.ts";

const cases: Array<{ input: Parameters<typeof formatSpellEffectValue>[0]; expected: string }> = [
    { input: { amount: { base: 40, unit: { kind: "FIXED" } } }, expected: "40" },
    { input: { amount: { base: 30, unit: { kind: "PERCENT", stat: "ATK" } }, stat: "ATK" }, expected: "30%" },
    { input: { amount: { base: 30, unit: { kind: "PERCENT", stat: "ATK" } } }, expected: "(30% of Atk)" },
];

test.each(cases)("formats $input.amount.unit.kind values", (arg) => {
    expect(formatSpellEffectValue(arg.input)).toBe(arg.expected);
});
