import type { ISpellEffectValue } from "../../../../../../../../../domain/game/models/spellEffectValue.types.ts";
import { STAT_DESCRIPTION_STRINGS, type TSpellEffectValue } from "../spellEffectDescriptions.ts";
import isPercentUnit from "./formatSpellEffectValue/isPercentUnit.ts";

export default function formatSpellEffectValue(arg: {
    amount: ISpellEffectValue | TSpellEffectValue;
    stat?: keyof typeof STAT_DESCRIPTION_STRINGS;
}): string {
    if (!isPercentUnit(arg.amount.unit)) {
        return arg.amount.base.toString();
    }

    const unit = arg.amount.unit;
    if (arg.stat === unit.stat) {
        return `${arg.amount.base}%`;
    }

    return `(${arg.amount.base}% of ${STAT_DESCRIPTION_STRINGS[unit.stat]})`;
}
