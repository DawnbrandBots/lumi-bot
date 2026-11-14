import { ESpellEffectsKind } from "../../../../../../../../domain/game/models/spell.types.ts";
import { REGULAR_DESCRIPTION_SEPARATOR, type TSpellEffectDescriptionsArgument } from "./spellEffectDescriptions.ts";
import describeNormalSpellEffects from "./spellEffectDescriptions/describeSpellEffects/describeNormalSpellEffects.ts";
import formatInlineSpellProperties from "./spellEffectDescriptions/describeSpellEffects/formatInlineSpellProperties.ts";
import lowercaseFirstLetter from "./spellEffectDescriptions/lowercaseFirstLetter.ts";

/** @returns A string describing the spell's effects. Meant to be displayed in a message on Discord. */
export default function describeSpellEffects(arg: {
    spell: TSpellEffectDescriptionsArgument;
    inline?: boolean;
}): string {
    const spell = arg.spell;
    const inline = arg.inline ?? false;
    const countdown = spell.countdown ? `After ${spell.countdown} seconds` : "";

    if (spell.effects.kind === ESpellEffectsKind.NORMAL) {
        const effectDescription = describeNormalSpellEffects({ spell, effects: spell.effects.effects, inline });
        const description = countdown
            ? inline
                ? `${countdown}, ${lowercaseFirstLetter(effectDescription)}`
                : `${countdown}:${REGULAR_DESCRIPTION_SEPARATOR}${effectDescription}`
            : effectDescription;
        return inline ? description + formatInlineSpellProperties(spell) : description;
    }

    const light = describeNormalSpellEffects({ spell, effects: spell.effects.light, inline });
    const shadow = describeNormalSpellEffects({ spell, effects: spell.effects.shadow, inline });

    if (inline) {
        const trimPeriod = (description: string) => description.replace(/\.$/, "");
        const formDescription = `In Light form: ${lowercaseFirstLetter(trimPeriod(light))}; in Shadow form: ${lowercaseFirstLetter(trimPeriod(shadow))}.`;
        const description = countdown ? `${countdown}, ${lowercaseFirstLetter(formDescription)}` : formDescription;
        return description + formatInlineSpellProperties(spell);
    }

    return [...(countdown ? [`${countdown}:`] : []), "In Light form:", light, "In Shadow form:", shadow].join(
        REGULAR_DESCRIPTION_SEPARATOR,
    );
}
