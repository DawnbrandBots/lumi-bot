import { expect, test } from "vitest";
import formatEffectiveness from "../../../../../../../../../../../src/presentation/discord/mappers/search/mapSearchResultToMessages/success/mapSearchSuccessValueToMessages/utils/spellEffectDescriptions/formatEffectiveness.ts";

test("omits absent effectiveness", () => {
    expect(formatEffectiveness({ amount: { base: 10, unit: { kind: "FIXED" } }, preposition: "against" })).toBe("");
});

test("joins effectiveness values and their target groups", () => {
    expect(
        formatEffectiveness({
            amount: {
                base: 10,
                unit: { kind: "FIXED" },
                effectiveness: [
                    { base: 20, appliesTo: { property: "kind", value: "DISCIPLE" } },
                    { base: 30, appliesTo: { property: "weaponType.range", value: 2 } },
                ],
            },
            preposition: "against",
        }),
    ).toBe("20 against disciples, 30 against units with a range of 2");
});
