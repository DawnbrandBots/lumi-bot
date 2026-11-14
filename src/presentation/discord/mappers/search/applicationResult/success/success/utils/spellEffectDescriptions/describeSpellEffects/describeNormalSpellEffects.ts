import {
    INLINE_DESCRIPTION_SEPARATOR,
    REGULAR_DESCRIPTION_SEPARATOR,
    type TRootSpellEffectInput,
    type TSpellEffectDescriptionsArgument,
} from "../../spellEffectDescriptions.ts";
import lowercaseFirstLetter from "../lowercaseFirstLetter.ts";
import describeSpellEffect from "../utils/describeSpellEffect.ts";
import describeTarget from "../utils/describeTarget.ts";
import haveSameShapeOverride from "./describeNormalSpellEffects/haveSameShapeOverride.ts";
import isStatusEffect from "./describeNormalSpellEffects/isStatusEffect.ts";

export default function describeNormalSpellEffects(arg: {
    spell: TSpellEffectDescriptionsArgument;
    effects: TRootSpellEffectInput[];
    inline: boolean;
}): string {
    const spell = arg.spell;
    const effects = arg.effects;
    const inline = arg.inline;
    let res = "";

    const statusEffects = effects.filter(isStatusEffect);
    const firstStatusEffect = statusEffects[0];
    // The description intro for status effects ("Grants status to <TARGETS>:") can be long.
    // This if branch moves the intro of status effects at the beginning of the resulting string
    // if all effects are of kind "STATUS" and have the same target kind, as to not repeat the
    // intro on each line.
    if (
        effects.length > 1 &&
        statusEffects.length === effects.length &&
        firstStatusEffect &&
        statusEffects.every(
            (effect) =>
                effect.target === firstStatusEffect.target &&
                haveSameShapeOverride({ a: effect, b: firstStatusEffect }),
        )
    ) {
        // TODO: target guaranteed to exist for IStatusEffect, but type should be updated to reflect that
        const target = describeTarget({ effect: firstStatusEffect, spell, inline })!;
        const descriptions = statusEffects.map((effect) =>
            describeSpellEffect({ effect: effect.effect, spell, inline }),
        );
        if (inline) {
            res += `Grants "${descriptions.map(lowercaseFirstLetter).join(INLINE_DESCRIPTION_SEPARATOR)}" to ${target}.`;
        } else {
            res += [`Grants statuses to ${target}:`, ...descriptions.map((description) => `1. ${description}.`)].join(
                REGULAR_DESCRIPTION_SEPARATOR,
            );
        }
    } else {
        const descriptions = effects.map((effect) => describeSpellEffect({ effect, spell, inline }));
        res += inline
            ? `${[descriptions[0]!, ...descriptions.slice(1).map(lowercaseFirstLetter)].join(INLINE_DESCRIPTION_SEPARATOR)}.`
            : descriptions.map((description) => `1. ${description}.`).join(REGULAR_DESCRIPTION_SEPARATOR);
    }

    return res;
}
