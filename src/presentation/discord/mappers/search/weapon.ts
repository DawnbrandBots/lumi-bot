import { bold, ComponentType, heading, HeadingLevel, italic, unorderedList } from "discord.js";
import assetUrlConfigFormatter from "../../../../utils/fireEmblemWiki/assetUrlConfigFormatter.ts";
import ASSET_URL_CONFIGS from "../../../../utils/fireEmblemWiki/assetUrlConfigs.ts";
import { toAsciiTable } from "../../../../utils/table.ts";
import type { ISearchMapper } from "../search.ts";

const weaponSpriteAssetUrlFormatter = (name: string) =>
    assetUrlConfigFormatter({
        config: ASSET_URL_CONFIGS.WEAPON_SPRITE,
        entityName: name,
    });

const weapon: ISearchMapper<"weapon"> = (weapon) => {
    const introStr = `Level ${weapon.level} ${weapon.weaponType.name}${weapon.prfDisciple ? `, exclusive to ${weapon.prfDisciple.name}` : ""}`;

    const statsTable = [
        ["Variant", "Atk", "(-)", "HP"],
        [
            "HP",
            weapon.getWeaponVariantStat({ stat: "hp", variant: "ATK" }),
            weapon.getWeaponVariantStat({ stat: "hp", variant: "NEUTRAL" }),
            weapon.getWeaponVariantStat({ stat: "hp", variant: "HP" }),
        ],
        [
            "Atk",
            weapon.getWeaponVariantStat({ stat: "atk", variant: "ATK" }),
            weapon.getWeaponVariantStat({ stat: "atk", variant: "NEUTRAL" }),
            weapon.getWeaponVariantStat({ stat: "atk", variant: "HP" }),
        ],
    ];
    const statsTableAscii = toAsciiTable({ data: statsTable, cellPadding: 3 });
    const statsTableStr = `\`\`\`\n${statsTableAscii}\n\`\`\``;

    const skillsStr = unorderedList(
        [
            weapon.weaponTypeSkill && `${bold(weapon.weaponTypeSkill.name)}: ${weapon.weaponTypeSkill.description}`,
            weapon.uniqueSkill && `${bold(weapon.uniqueSkill.name)}: ${weapon.uniqueSkill.description}`,
            weapon.freeSkillSlots > 0
                ? `${weapon.freeSkillSlots} free skill slot${weapon.freeSkillSlots !== 1 ? "s" : ""}`
                : italic(`No free skill slots`),
        ].filter((s) => s != null),
    );

    return {
        reply: [
            {
                type: ComponentType.Section,
                components: [
                    { type: ComponentType.TextDisplay, content: heading(weapon.name, HeadingLevel.Three) },
                    { type: ComponentType.TextDisplay, content: introStr },
                ],
                accessory: {
                    type: ComponentType.Thumbnail,
                    media: { url: weaponSpriteAssetUrlFormatter(weapon.name) },
                },
            },
            { type: ComponentType.TextDisplay, content: `${bold("Skills")}\n${skillsStr}` },
            { type: ComponentType.TextDisplay, content: `${bold("Stats")}\n${statsTableStr}` },
        ],
    };
};

export default weapon;
