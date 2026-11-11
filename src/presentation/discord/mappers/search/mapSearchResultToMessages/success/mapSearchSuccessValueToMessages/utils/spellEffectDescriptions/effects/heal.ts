import type { TSpellEffectDescriptionFunctions } from "../../spellEffectDescriptions.ts";
import describeValueEffect from "../utils/describeValueEffect.ts";

export default function heal(arg: Parameters<TSpellEffectDescriptionFunctions["HEAL"]>[0]) {
    const effect = arg.effect;
    const spell = arg.spell;
    const inline = arg.inline;
    return describeValueEffect({
        effect,
        spell,
        verb: "Restores",
        object: "HP",
        effectivenessPreposition: "for",
        inline,
    });
}
