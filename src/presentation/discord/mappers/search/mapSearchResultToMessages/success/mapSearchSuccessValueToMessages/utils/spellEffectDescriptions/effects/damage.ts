import type { TSpellEffectDescriptionFunctions } from "../../spellEffectDescriptions.ts";
import describeValueEffect from "../utils/describeValueEffect.ts";

export default function damage(arg: Parameters<TSpellEffectDescriptionFunctions["DAMAGE"]>[0]) {
    const effect = arg.effect;
    const spell = arg.spell;
    const inline = arg.inline;
    return describeValueEffect({
        effect,
        spell,
        verb: "Deals",
        object: `${effect.color.name} damage`,
        effectivenessPreposition: "against",
        inline,
    });
}
