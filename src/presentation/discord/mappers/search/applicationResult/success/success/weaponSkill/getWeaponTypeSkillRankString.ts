import type { IWeaponTypeWeaponSkill } from "../../../../../../../../domain/game/models/weaponTypeWeaponSkill.types.ts";

export default function getWeaponTypeSkillRankString(
    arg: Pick<IWeaponTypeWeaponSkill, "rank"> & {
        weaponType: Pick<IWeaponTypeWeaponSkill["weaponType"], "name">;
    },
): string {
    switch (arg.rank) {
        case 1:
            return `level 3 ${arg.weaponType.name}s`;
        case 2:
            return `level 5 ${arg.weaponType.name}s`;
        case 3:
            return `level 6 to 8 ${arg.weaponType.name}s`;
    }
}
