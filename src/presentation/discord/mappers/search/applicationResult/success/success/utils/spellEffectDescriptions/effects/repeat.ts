import type { TSpellEffectDescriptionFunctions } from "../../spellEffectDescriptions.ts";
import describeSpellEffect from "../utils/describeSpellEffect.ts";

export default function repeat(arg: Parameters<TSpellEffectDescriptionFunctions["REPEAT"]>[0]) {
    const effect = arg.effect;
    const spell = arg.spell;
    const inline = arg.inline;
    const intervalStr = effect.interval > 0 ? ` every ${effect.interval} seconds` : "";
    const timesStr = effect.times === 1 ? "time" : "times";
    return `${describeSpellEffect({ effect: effect.effect, spell, inline })}${intervalStr} (${effect.times} ${timesStr})`;
}
