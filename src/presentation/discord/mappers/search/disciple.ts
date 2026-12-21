import {
    heading,
    HeadingLevel,
    ComponentType,
    bold,
    codeBlock,
    hyperlink,
    italic,
    quote,
    unorderedList,
} from "discord.js";
import { DISCIPLE_MAXIXUM_LEVEL, DISCIPLE_MINIMUM_RELEVANT_LEVEL } from "../../../../domain/game/constants.ts";
import type { IDisciple } from "../../../../domain/game/models/disciple.types.ts";
import type { IMusic } from "../../../../domain/game/models/music.types.ts";
import range from "../../../../utils/range.ts";
import { toAsciiTable } from "../../../../utils/table.ts";
import type { ISearchMapper } from "../search.ts";
import { describeSpellEffects } from "./spellEffectDescriptions.ts";

export function getDiscipleBaseStatsTable(disciple: Pick<IDisciple, "getHp" | "getAtk">): (string | number)[][] {
    const relevantLevels = Array.from(
        range({ start: DISCIPLE_MINIMUM_RELEVANT_LEVEL, end: DISCIPLE_MAXIXUM_LEVEL + 1 }),
    );
    return [
        ["Level", 1, ...relevantLevels],
        ["HP", disciple.getHp({ level: 1 }), ...relevantLevels.map((level) => disciple.getHp({ level }))],
        ["Atk", disciple.getAtk({ level: 1 }), ...relevantLevels.map((level) => disciple.getAtk({ level }))],
    ];
}

function formatShadowMusicStrValue(music: Pick<IMusic, "name" | "url">) {
    return music.url ? hyperlink(music.name, music.url) : music.name;
}

const mapDiscipleToMessage: ISearchMapper<"disciple"> = (disciple) => {
    const typesStr = `${disciple.weaponType.name} ${disciple.movementType.name} disciple`;

    const shadowMusicStr = `${bold("Theme")}: ${formatShadowMusicStrValue(disciple.shadowMusic)}${disciple.shadowResultsScreenMusic.url ? ` (${formatShadowMusicStrValue({ name: "results screen", url: disciple.shadowResultsScreenMusic.url })})` : ""}`;

    const supports = [...disciple.supports];
    const supportsStr =
        supports.length > 0
            ? `${bold("Supports")}: ${supports.map(({ name }) => name).join(", ")}`
            : italic("This disciple has no supports");
    const prfStr = `${bold("PRF")}: ${disciple.prfWeapon.name}`;

    const spellsStr = unorderedList(
        [...disciple.spells].map((spell) => `${bold(spell.name)}: ${describeSpellEffects(spell, true)}`),
    );

    const baseStatsTable = getDiscipleBaseStatsTable(disciple);
    const baseStatsTableAscii = toAsciiTable({ data: baseStatsTable, cellPadding: 3 });
    const baseStatsStr = codeBlock(baseStatsTableAscii);

    const title = `${disciple.name}, ${disciple.epithet}`;
    const description = [quote(disciple.description), typesStr, prfStr, shadowMusicStr, supportsStr].join("\n");

    return {
        reply: [
            { type: ComponentType.TextDisplay, content: heading(title, HeadingLevel.Three) },
            { type: ComponentType.TextDisplay, content: description },
            { type: ComponentType.TextDisplay, content: `${bold("Spells")}\n${spellsStr}` },
            { type: ComponentType.TextDisplay, content: `${bold("Base stats")}\n${baseStatsStr}` },
        ],
    };
};

export default mapDiscipleToMessage;
