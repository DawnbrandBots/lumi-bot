import {
    ESpellEffectScalingStrategy,
    ESpellEffectValueUnitKind,
} from "../../../../../../../../../../../domain/game/models/spellEffectValue.types.ts";
import { SPELL_EFFECT_VALUE_SCALING_STRATEGIES, type TEffectWithAmountInput } from "../../../spellEffectValues.ts";

const withEffectiveness = (effect: TEffectWithAmountInput) => {
    const strategy =
        SPELL_EFFECT_VALUE_SCALING_STRATEGIES[
            effect.amount.scalingStrategyOverride ??
                (effect.amount.unit.kind === ESpellEffectValueUnitKind.FIXED
                    ? ESpellEffectScalingStrategy.ADDITIVE_BASE_PERCENT_10
                    : ESpellEffectScalingStrategy.ADDITIVE_BASE_PERCENT_5)
        ];
    return [strategy(effect.amount)].concat(
        effect.amount.effectiveness?.map((effectiveness) =>
            (effectiveness.scalingStrategyOverride
                ? SPELL_EFFECT_VALUE_SCALING_STRATEGIES[effectiveness.scalingStrategyOverride]
                : strategy)({
                base: effectiveness.base,
            }),
        ) ?? [],
    );
};

export default withEffectiveness;
