import { heading, HeadingLevel, ComponentType, bold } from "discord.js";
import type { IWeaponTypeWeaponSkill } from "../../../../domain/game/models/weaponTypeWeaponSkill.types.ts";
import type { ISearchMapper } from "../search.ts";

function getWeaponTypeSkillRankString(rank: IWeaponTypeWeaponSkill["rank"], weaponTypeName: string): string {
    switch (rank) {
        case 1:
            return `level 3 ${weaponTypeName}s`;
        case 2:
            return `level 5 ${weaponTypeName}s`;
        case 3:
            return `level 6 to 8 ${weaponTypeName}s`;
    }
}

const mapWeaponSkillToMessage: ISearchMapper<"weaponSkill"> = (weaponSkill) => {
    const description = [
        `${bold("Effect")}: ${weaponSkill.description}`,
        `${bold("Weapons")}: ${[
            ...Array.from(weaponSkill.uniqueSkillWeapons).map((weapon) => weapon.name),
            ...Array.from(weaponSkill.weaponTypeWeaponSkills).map((weaponTypeWeaponSkill) =>
                getWeaponTypeSkillRankString(weaponTypeWeaponSkill.rank, weaponTypeWeaponSkill.weaponType.name),
            ),
        ].join(", ")}.`,
    ].join("\n");

    return {
        reply: [
            { type: ComponentType.TextDisplay, content: heading(weaponSkill.name, HeadingLevel.Three) },
            { type: ComponentType.TextDisplay, content: description },
        ],
    };
};

export default mapWeaponSkillToMessage;
