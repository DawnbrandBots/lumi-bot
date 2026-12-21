import { describe, expect, test } from "vitest";
import weaponSkill from "../../../../../../src/presentation/discord/mappers/search/weaponSkill.ts";
import { WEAPON_SKILL } from "./weaponSkill.fixtures.ts";

describe(weaponSkill.name, () => {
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
    ])("%s", (_, input) => {
        expect(weaponSkill(input)).toMatchSnapshot();
    });
});
