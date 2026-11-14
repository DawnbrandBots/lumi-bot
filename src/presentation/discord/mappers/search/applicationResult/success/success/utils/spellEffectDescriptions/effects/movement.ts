import type { TSpellEffectDescriptionFunctions } from "../../spellEffectDescriptions.ts";
import { DIRECTION_DESCRIPTION_STRINGS } from "../../spellEffectDescriptions.ts";
import describeTarget from "../utils/describeTarget.ts";

export default function movement(arg: Parameters<TSpellEffectDescriptionFunctions["MOVEMENT"]>[0]) {
    const effect = arg.effect;
    const spell = arg.spell;
    const inline = arg.inline;
    const plural = effect.count > 1 ? "s" : "";

    return `Moves ${describeTarget({ effect, spell, inline })} ${effect.count} tile${plural} ${DIRECTION_DESCRIPTION_STRINGS[effect.direction]}`;
}
