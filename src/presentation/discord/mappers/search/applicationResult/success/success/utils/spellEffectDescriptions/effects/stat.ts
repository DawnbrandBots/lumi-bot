import type { TSpellEffectDescriptionFunctions } from "../../spellEffectDescriptions.ts";
import { STAT_CHANGE_DESCRIPTION_STRINGS, STAT_DESCRIPTION_STRINGS } from "../../spellEffectDescriptions.ts";
import formatSpellEffectValue from "../formatSpellEffectValue.ts";
import formatEffectiveness from "../formatEffectiveness.ts";
import describeUnitSelector from "../describeUnitSelector.ts";

export default function stat(arg: Parameters<TSpellEffectDescriptionFunctions["STAT"]>[0]) {
    const effect = arg.effect;
    const valueStr = formatSpellEffectValue({ amount: effect.amount, stat: effect.stat });
    const effectivenessStr = formatEffectiveness({ amount: effect.amount, preposition: "for" });
    const statChange = STAT_CHANGE_DESCRIPTION_STRINGS[effect.statChange];
    const onlyForStr = effect.onlyFor ? `${describeUnitSelector(effect.onlyFor)} only` : "";

    return `${statChange.verb} ${STAT_DESCRIPTION_STRINGS[effect.stat]} ${statChange.preposition} ${valueStr} (${[effectivenessStr, onlyForStr, effect.duration == null ? "permanent" : effect.duration + " turns"].filter((s) => !!s).join(", ")})`;
}
