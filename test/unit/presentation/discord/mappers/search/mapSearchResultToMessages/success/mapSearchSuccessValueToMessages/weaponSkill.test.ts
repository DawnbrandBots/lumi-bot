import { describe, expect, test } from "vitest";
import weaponSkillToMessage from "../../../../../../../../../src/presentation/discord/mappers/search/mapSearchResultToMessages/success/mapSearchSuccessValueToMessages/weaponSkill.ts";
import { WEAPON_SKILL } from "../../../weaponSkill.fixtures.ts";

describe(weaponSkillToMessage.name, () => {
    test.each([
        ["with weapon type and unique usages", WEAPON_SKILL],
        [
            "without usages",
            {
                ...WEAPON_SKILL,
                uniqueSkillWeapons: [],
                weaponTypeWeaponSkills: [],
            },
        ],
    ])("%s", (_, weaponSkill) => {
        expect(weaponSkillToMessage(weaponSkill)).toMatchSnapshot();
    });
});
