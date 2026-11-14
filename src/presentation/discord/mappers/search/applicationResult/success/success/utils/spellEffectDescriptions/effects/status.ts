import type { TSpellEffectDescriptionFunctions } from "../../spellEffectDescriptions.ts";
import describeSpellEffect from "../utils/describeSpellEffect.ts";
import describeTarget from "../utils/describeTarget.ts";
import lowercaseFirstLetter from "../lowercaseFirstLetter.ts";

export default function status(arg: Parameters<TSpellEffectDescriptionFunctions["STATUS"]>[0]) {
    const effect = arg.effect;
    const spell = arg.spell;
    const inline = arg.inline;
    const description = lowercaseFirstLetter(describeSpellEffect({ effect: effect.effect, spell, inline }));
    return `Grants "${description}" to ${describeTarget({ effect, spell, inline })}`;
}
