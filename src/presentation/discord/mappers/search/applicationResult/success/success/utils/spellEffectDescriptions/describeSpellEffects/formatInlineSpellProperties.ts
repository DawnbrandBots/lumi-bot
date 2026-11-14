import {
    SPELL_DEFAULT_COOLDOWN,
    SPELL_DEFAULT_USE_COUNT,
} from "../../../../../../../../../../domain/game/constants.ts";
import type { TSpellEffectDescriptionsArgument } from "../../spellEffectDescriptions.ts";

export default function formatInlineSpellProperties(spell: TSpellEffectDescriptionsArgument): string {
    const properties: string[] = [];

    // TODO: ?? because uses can also be undefined. This field should be number only, with Infinity as default value.
    if ((spell.uses ?? SPELL_DEFAULT_USE_COUNT) !== SPELL_DEFAULT_USE_COUNT) {
        properties.push(`Uses: ${spell.uses}`);
    }

    if (spell.cooldown !== SPELL_DEFAULT_COOLDOWN) {
        properties.push(`Cooldown: ${spell.cooldown}`);
    }

    if (spell.onlyFor) {
        properties.push(`Usable only by ${spell.onlyFor.name} units`);
    }

    return properties.length ? ` (${properties.join(", ")})` : "";
}
