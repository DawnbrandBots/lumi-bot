import { describe, expect, test } from "vitest";
import weaponToMessage from "../../../../../../../../../src/presentation/discord/mappers/search/mapSearchResultToMessages/success/mapSearchSuccessValueToMessages/weapon.ts";
import { DISCIPLE } from "../../../disciple.fixtures.ts";
import { WEAPON } from "../../../weapon.fixtures.ts";

describe(weaponToMessage.name, () => {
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
    ])("%s", (_, weapon) => {
        expect(weaponToMessage(weapon)).toMatchSnapshot();
    });
});
