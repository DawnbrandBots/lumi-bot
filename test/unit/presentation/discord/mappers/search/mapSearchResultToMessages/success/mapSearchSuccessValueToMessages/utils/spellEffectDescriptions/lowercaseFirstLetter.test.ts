import { expect, test } from "vitest";
import lowercaseFirstLetter from "../../../../../../../../../../../src/presentation/discord/mappers/search/mapSearchResultToMessages/success/mapSearchSuccessValueToMessages/utils/spellEffectDescriptions/lowercaseFirstLetter.ts";

test.each([
    { input: "Damage", expected: "damage" },
    { input: "already lowercase", expected: "already lowercase" },
    { input: "", expected: "" },
])("lowercases the first character of $input", (arg) => {
    expect(lowercaseFirstLetter(arg.input)).toBe(arg.expected);
});
