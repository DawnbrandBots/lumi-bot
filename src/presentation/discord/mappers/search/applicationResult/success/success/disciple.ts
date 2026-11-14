import { bold, codeBlock, italic, quote, unorderedList } from "discord.js";
import type { IDisciple } from "../../../../../../../domain/game/models/disciple.types.ts";
import toAsciiTable from "../../../../../../../utils/toAsciiTable.ts";
import formatShadowMusicStrValue from "./disciple/formatShadowMusicStrValue.ts";
import getDiscipleBaseStatsTable from "./disciple/getDiscipleBaseStatsTable.ts";
import describeSpellEffects from "./utils/describeSpellEffects.ts";

export default function disciple(disciple: IDisciple) {
    const typesStr = `${disciple.weaponType.name} ${disciple.movementType.name} disciple`;

    const shadowMusicStr = `${bold("Theme")}: ${formatShadowMusicStrValue(disciple.shadowMusic)}${disciple.shadowResultsScreenMusic.url ? ` (${formatShadowMusicStrValue({ name: "results screen", url: disciple.shadowResultsScreenMusic.url })})` : ""}`;

    const supports = [...disciple.supports];
    const supportsStr =
        supports.length > 0
            ? `${bold("Supports")}: ${supports.map((arg) => arg.name).join(", ")}`
            : italic("This disciple has no supports");
    const prfStr = `${bold("PRF")}: ${disciple.prfWeapon.name}`;

    const spellsStr = unorderedList(
        [...disciple.spells].map((spell) => `${bold(spell.name)}: ${describeSpellEffects({ spell, inline: true })}`),
    );

    const baseStatsTable = getDiscipleBaseStatsTable(disciple);
    const baseStatsTableAscii = toAsciiTable({ data: baseStatsTable, cellPadding: 3 });
    const baseStatsStr = codeBlock(baseStatsTableAscii);

    const title = `${disciple.name}, ${disciple.epithet}`;
    const description = [quote(disciple.description), typesStr, prfStr, shadowMusicStr, supportsStr].join("\n");

    const fields = [
        {
            name: "Spells",
            value: spellsStr,
            inline: false,
        },
        {
            name: "Base stats",
            value: baseStatsStr,
            inline: false,
        },
    ];

    return {
        reply: {
            embed: {
                title,
                description,
                fields,
            },
        },
    };
}
