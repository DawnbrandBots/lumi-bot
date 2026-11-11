import { bold } from "discord.js";
import type { IWeaponSkill } from "../../../../domain/game/models/weaponSkill.types.ts";
import getWeaponTypeSkillRankString from "./weaponSkill/getWeaponTypeSkillRankString.ts";

export default function mapWeaponSkillToMessage(weaponSkill: IWeaponSkill) {
    const description = [
        `${bold("Effect")}: ${weaponSkill.description}`,
        `${bold("Weapons")}: ${[
            ...Array.from(weaponSkill.uniqueSkillWeapons).map((weapon) => weapon.name),
            ...Array.from(weaponSkill.weaponTypeWeaponSkills).map((weaponTypeWeaponSkill) =>
                getWeaponTypeSkillRankString(weaponTypeWeaponSkill),
            ),
        ].join(", ")}.`,
    ].join("\n");

    return {
        reply: {
            embed: {
                title: weaponSkill.name,
                description: description,
            },
        },
    };
}
