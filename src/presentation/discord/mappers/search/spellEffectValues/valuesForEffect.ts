import { ESpellEffectScalingStrategy } from "../../../../../domain/game/models/spellEffectValue.types.ts";
import {
    SPELL_EFFECT_VALUE_SCALING_STRATEGIES,
    type ISpellEffectValueWithToLevel,
    type TSpellEffectValueGetterInput,
} from "../spellEffectValues.ts";
import withEffectiveness from "./withEffectiveness.ts";

const SPELL_EFFECT_VALUE_GETTERS: {
    [K in TSpellEffectValueGetterInput["kind"]]: (
        effect: Extract<TSpellEffectValueGetterInput, { kind: K }>,
    ) => ISpellEffectValueWithToLevel[];
} = {
    DAMAGE: withEffectiveness,
    HEAL: withEffectiveness,
    MOVEMENT: () => [],
    STAT: withEffectiveness,
    STATUS(effect) {
        return valuesForEffect(effect.effect);
    },
    REPEAT(effect) {
        return valuesForEffect(effect.effect);
    },
    WARP: () => [],
    OBSTACLE(effect) {
        return [
            SPELL_EFFECT_VALUE_SCALING_STRATEGIES.ADDITIVE_BASE_PERCENT_10({
                base: effect.hp.base,
            }),
        ];
    },
    TILE(effect) {
        return valuesForEffect(effect.repeat);
    },
    SUMMON(effect) {
        return [
            SPELL_EFFECT_VALUE_SCALING_STRATEGIES[
                effect.hp.scalingStrategyOverride ?? ESpellEffectScalingStrategy.ADDITIVE_BASE_PERCENT_10
            ]({
                base: effect.hp.base,
            }),
            SPELL_EFFECT_VALUE_SCALING_STRATEGIES[
                effect.atk.scalingStrategyOverride ?? ESpellEffectScalingStrategy.MINION_ATK
            ](effect.atk),
        ];
    },
};

export default function valuesForEffect<K extends TSpellEffectValueGetterInput["kind"]>(
    effect: Extract<TSpellEffectValueGetterInput, { kind: K }>,
): ISpellEffectValueWithToLevel[] {
    return SPELL_EFFECT_VALUE_GETTERS[effect.kind](effect);
}
