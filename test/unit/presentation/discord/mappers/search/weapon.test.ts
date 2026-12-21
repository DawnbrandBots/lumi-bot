import { describe, expect, test } from "vitest";
import weapon from "../../../../../../src/presentation/discord/mappers/search/weapon.ts";
import { DISCIPLE } from "./disciple.fixtures.ts";
import { WEAPON } from "./weapon.fixtures.ts";

describe(weapon.name, () => {
    test.each([
        ["with skills", WEAPON],
        [
            "with an exclusive disciple",
            {
                ...WEAPON,
                prfDisciple: DISCIPLE,
            },
        ],
        [
            "without optional skills",
            {
                ...WEAPON,
                weaponTypeSkill: null,
                uniqueSkill: null,
            },
        ],
    ])("%s", (_, input) => {
        expect(weapon(input)).toMatchSnapshot();
    });
});
