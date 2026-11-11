import { expect, test } from "vitest";
import getWeaponTypeSkillRankString from "../../../../../../../../../../src/presentation/discord/mappers/search/mapSearchResultToMessages/success/mapSearchSuccessValueToMessages/weaponSkill/getWeaponTypeSkillRankString.ts";

test.each([
    { rank: 1, expected: "level 3 swords" },
    { rank: 2, expected: "level 5 swords" },
    { rank: 3, expected: "level 6 to 8 swords" },
] as const)("formats rank $rank", (arg) => {
    expect(getWeaponTypeSkillRankString({ rank: arg.rank, weaponType: { name: "sword" } })).toBe(arg.expected);
});
