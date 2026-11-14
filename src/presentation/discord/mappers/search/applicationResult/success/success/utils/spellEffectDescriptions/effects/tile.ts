import type { TSpellEffectDescriptionFunctions } from "../../spellEffectDescriptions.ts";
import describeSpellEffect from "../utils/describeSpellEffect.ts";
import describeTarget from "../utils/describeTarget.ts";

export default function tile(arg: Parameters<TSpellEffectDescriptionFunctions["TILE"]>[0]) {
    const effect = arg.effect;
    const spell = arg.spell;
    const inline = arg.inline;
    return `Grants effect to ${describeTarget({ effect, spell, inline })}: ${describeSpellEffect({ effect: effect.repeat, spell, inline })}`;
}
