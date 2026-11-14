import { codeBlock, type APIEmbedField } from "discord.js";
import { ESpellEffectsKind, type ISpell } from "../../../../../../../../domain/game/models/spell.types.ts";
import range from "../../../../../../../../utils/range.ts";
import toAsciiTable from "../../../../../../../../utils/toAsciiTable.ts";
import formatInnerTableRows from "./formatSpellValues/formatInnerTableRows.ts";
import type spellEffectsValues from "./utils/spellEffectsValues.ts";

export default function formatSpellValues(arg: {
    spell: ISpell;
    values: ReturnType<typeof spellEffectsValues>;
}): [APIEmbedField, APIEmbedField] | [APIEmbedField] {
    const innerTable = (rangeArg: { start: number; end: number }) => {
        const levelsRow = Array.from(range(rangeArg));
        const rows =
            arg.values.kind === ESpellEffectsKind.NORMAL
                ? formatInnerTableRows({
                      values: arg.values.effects,
                      levelsRow,
                      indexFormat: (index) => `${index}.`,
                  })
                : [
                      ...formatInnerTableRows({
                          values: arg.values.light,
                          levelsRow,
                          indexFormat: (index) => `L${index}`,
                      }),
                      ...formatInnerTableRows({
                          values: arg.values.shadow,
                          levelsRow,
                          indexFormat: (index) => `S${index}`,
                      }),
                  ];
        const data = [["", ...levelsRow], ...rows];
        return toAsciiTable({ data, cellPadding: 3, omitVerticalSeparator: true });
    };

    if (arg.spell.disciple) {
        const innerTable1 = innerTable({
            start: 1,
            end: 7,
        });
        const innerTable2 = innerTable({
            start: 7,
            end: 13,
        });

        // Values are split between two tables, each in an embed field of their own, so that the two tables can be displayed side by side on PC,
        // but stacked vertically on mobile.
        // It appears the two tables, side by side, as they are currently formatted, take just the right amount of horizontal space to fit in an embed on PC.
        return [
            { name: "Effects' values by level", value: codeBlock(innerTable1), inline: true },
            // Empty or blank characters-only name would cause the title HTML element in embed field to disappear, not just exist and have an empty string as content.
            // On PC, this results in the field's value being lifted up, thus not aligning horizontally with the previous field's value.
            // On mobile, an empty name does NOT result in the value being lifted up, so no vertical space can be saved.
            { name: "-", value: codeBlock(innerTable2), inline: true },
        ];
    } else {
        return [{ name: "Effects' values by level", value: codeBlock(innerTable({ start: 1, end: 2 })) }];
    }
}
