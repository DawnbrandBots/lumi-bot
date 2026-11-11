import { describe, expect, test } from "vitest";
import { ESpellEffectsKind, ESpellRole } from "../../../../../../../../../../../src/domain/game/models/spell.types.ts";
import { ESpellEffectKind } from "../../../../../../../../../../../src/domain/game/models/spellEffect.types.ts";
import {
    ESpellEffectScalingStrategy,
    ESpellEffectValueUnitKind,
} from "../../../../../../../../../../../src/domain/game/models/spellEffectValue.types.ts";
import spellEffectsValues from "../../../../../../../../../../../src/presentation/discord/mappers/search/mapSearchResultToMessages/success/mapSearchSuccessValueToMessages/spell/utils/spellEffectsValues.ts";

function fixedValue(base: number, scalingStrategyOverride?: keyof typeof ESpellEffectScalingStrategy) {
    return {
        base,
        scalingStrategyOverride,
        unit: { kind: ESpellEffectValueUnitKind.FIXED },
    };
}

function percentValue(base: number, scalingStrategyOverride?: keyof typeof ESpellEffectScalingStrategy) {
    return {
        base,
        scalingStrategyOverride,
        unit: { kind: ESpellEffectValueUnitKind.PERCENT },
    };
}

function serializeValues(values: ReturnType<typeof spellEffectsValues>) {
    return (values.kind === ESpellEffectsKind.NORMAL ? values.effects : [...values.light, ...values.shadow]).map(
        (group) =>
            group.map((value) => ({
                className: value.constructor.name,
                base: value.base,
            })),
    );
}

describe(spellEffectsValues.name, () => {
    test.each([
        [
            "damage and heal values",
            {
                role: ESpellRole.EX,
                effects: {
                    kind: ESpellEffectsKind.NORMAL,
                    effects: [
                        {
                            kind: ESpellEffectKind.DAMAGE,
                            amount: fixedValue(50),
                        },
                        {
                            kind: ESpellEffectKind.HEAL,
                            amount: fixedValue(30),
                        },
                    ],
                },
            },
        ],
        [
            "stat value and nested effectiveness values",
            {
                role: ESpellRole.EX,
                effects: {
                    kind: ESpellEffectsKind.NORMAL,
                    effects: [
                        {
                            kind: ESpellEffectKind.STAT,
                            amount: percentValue(20),
                        },
                        {
                            kind: ESpellEffectKind.STATUS,
                            effect: {
                                kind: ESpellEffectKind.STAT,
                                amount: {
                                    ...percentValue(30),
                                    effectiveness: [{ base: 0 }],
                                },
                            },
                        },
                    ],
                },
            },
        ],
        [
            "damage with effectiveness values",
            {
                role: ESpellRole.EX,
                effects: {
                    kind: ESpellEffectsKind.NORMAL,
                    effects: [
                        {
                            kind: ESpellEffectKind.DAMAGE,
                            amount: {
                                ...fixedValue(25),
                                effectiveness: [{ base: 40 }],
                            },
                        },
                    ],
                },
            },
        ],
        [
            "summon values",
            {
                role: ESpellRole.EX,
                effects: {
                    kind: ESpellEffectsKind.NORMAL,
                    effects: [
                        {
                            kind: ESpellEffectKind.SUMMON,
                            hp: {
                                base: 70,
                            },
                            atk: {
                                base: 45,
                            },
                        },
                    ],
                },
            },
        ],
        [
            "heal value followed by valueless movement",
            {
                role: ESpellRole.EX,
                effects: {
                    kind: ESpellEffectsKind.NORMAL,
                    effects: [
                        {
                            kind: ESpellEffectKind.HEAL,
                            amount: fixedValue(35),
                        },
                        {
                            kind: ESpellEffectKind.MOVEMENT,
                        },
                    ],
                },
            },
        ],
        [
            "only valueless movement",
            {
                role: ESpellRole.EX,
                effects: {
                    kind: ESpellEffectsKind.NORMAL,
                    effects: [
                        {
                            kind: ESpellEffectKind.MOVEMENT,
                        },
                    ],
                },
            },
        ],
        [
            "shadow percent damage",
            {
                role: ESpellRole.SHADOW,
                effects: {
                    kind: ESpellEffectsKind.NORMAL,
                    effects: [
                        {
                            kind: ESpellEffectKind.DAMAGE,
                            amount: percentValue(35, ESpellEffectScalingStrategy.ADDITIVE_FIXED_5),
                        },
                    ],
                },
            },
        ],
        [
            "non-scaling value",
            {
                role: ESpellRole.EX,
                effects: {
                    kind: ESpellEffectsKind.NORMAL,
                    effects: [
                        {
                            kind: ESpellEffectKind.DAMAGE,
                            amount: fixedValue(50, ESpellEffectScalingStrategy.NONE),
                        },
                    ],
                },
            },
        ],
        [
            "form-based values",
            {
                role: ESpellRole.EX,
                effects: {
                    kind: ESpellEffectsKind.FORM_BASED,
                    light: [
                        {
                            kind: ESpellEffectKind.DAMAGE,
                            amount: fixedValue(60),
                        },
                    ],
                    shadow: [
                        {
                            kind: ESpellEffectKind.DAMAGE,
                            amount: fixedValue(45),
                        },
                    ],
                },
            },
        ],
    ] satisfies ReadonlyArray<readonly [string, Parameters<typeof spellEffectsValues>[0]]>)("%s", (_, spell) => {
        expect(serializeValues(spellEffectsValues(spell))).toMatchSnapshot();
    });
});
