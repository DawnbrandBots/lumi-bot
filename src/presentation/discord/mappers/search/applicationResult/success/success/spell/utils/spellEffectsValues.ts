import type { ISpell } from "../../../../../../../../../domain/game/models/spell.types.ts";
import { ESpellEffectsKind } from "../../../../../../../../../domain/game/models/spell.types.ts";
import type {
    ISpellEffectValueWithToLevel,
    TSpellEffectValueGetterInput,
    TSpellEffects,
} from "../spellEffectValues.ts";
import valuesForEffect from "./spellEffectsValues/valuesForEffect.ts";

/**
 * Returns an object with an "effects" array of arrays of ${@link ISpellEffectValueWithToLevel} for each spell effect (or "light" and "shadow" arrays of arrays if the given spell has different effects based on form).
 * Subarrays have 0 or more entries depending on how many numeric values the effect has.
 *
 * Some examples with actual spells from the game:
 *
 * - "Aether EX" as argument returns an array with two subarrays, each with one entry: the first subarray's entry represents damage while the second subarray's entry represents healing.
 * - "Crossedge Boost EX" as argument returns an array with two subarrays:
 *   1. Subarray with one entry for the Atk stat boost.
 *   2. Subarray with two entries: one for the movement boost applied to Infantry units, the other for non-Infantry units (0).
 * - "Distant Thunder" as argument returns an array with one subarray with two entries: one for the regular damage and the other for damage dealt to ranged units.
 * - Any minion spell as argument returns an array with one subarray with two entries: one for the minion's HP and the other for Atk.
 * - "Heal Pull" as argument returns an array with one subarray with one entry for the Heal effect and another subarray with no entry for the Movement effect.
 * - "Minor Pull" as argument returns an array with one empty subarray since it only has one effect with no numeric value.
 */
export default function spellEffectsValues(
    spell: Pick<ISpell, "role"> & { readonly effects: TSpellEffects<TSpellEffectValueGetterInput[]> },
): TSpellEffects<ISpellEffectValueWithToLevel[][]> {
    if (spell.effects.kind === ESpellEffectsKind.NORMAL) {
        return {
            kind: ESpellEffectsKind.NORMAL,
            effects: spell.effects.effects.map(valuesForEffect),
        };
    }

    return {
        kind: ESpellEffectsKind.FORM_BASED,
        light: spell.effects.light.map(valuesForEffect),
        shadow: spell.effects.shadow.map(valuesForEffect),
    };
}
