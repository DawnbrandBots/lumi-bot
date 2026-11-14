import type { ISpellEffectValueWithToLevel } from "../spellEffectValues.ts";

export default function formatInnerTableRows(arg: {
    values: ISpellEffectValueWithToLevel[][];
    levelsRow: number[];
    indexFormat: (index: number) => string;
}) {
    return arg.values.flatMap((values, index) => {
        return values.map((value, valueIndex) => [
            valueIndex === 0 ? arg.indexFormat(index + 1) : "",
            ...arg.levelsRow.map((level, index) => (!value.scalesWithLevel && index > 0 ? "." : value.toLevel(level))),
        ]);
    });
}
