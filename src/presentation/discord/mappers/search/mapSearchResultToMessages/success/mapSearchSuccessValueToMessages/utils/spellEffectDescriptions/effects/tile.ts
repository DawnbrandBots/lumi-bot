import type { TSpellEffectDescriptionFunctions } from "../../spellEffectDescriptions.ts";
import { describeTarget, describeSpellEffect } from "../../spellEffectDescriptions.ts";

export default function tile(arg: Parameters<TSpellEffectDescriptionFunctions["TILE"]>[0]) {
    const effect = arg.effect;
    const spell = arg.spell;
    const inline = arg.inline;
    return `Grants effect to ${describeTarget(effect, spell, inline)}: ${describeSpellEffect(effect.repeat, spell, inline)}`;
}
