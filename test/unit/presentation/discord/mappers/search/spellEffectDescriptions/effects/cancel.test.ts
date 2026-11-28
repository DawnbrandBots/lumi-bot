import { describe, expect, test } from "vitest";
import {
    ESpellEffectKind,
    ESpellEffectTarget,
    type TStatusEffectMatch,
} from "../../../../../../../../src/domain/game/models/spellEffect.types.ts";
import { EStat } from "../../../../../../../../src/domain/game/models/stat.types.ts";
import { EStatChange } from "../../../../../../../../src/domain/game/models/statChange.types.ts";
import { SPELL_EFFECT_DESCRIPTION_FORMATTERS } from "../../../../../../../../src/presentation/discord/mappers/search/spellEffectDescriptions.ts";
import { CROSS_SHAPE, SINGLE_TILE_SHAPE } from "../utils.ts";

describe(SPELL_EFFECT_DESCRIPTION_FORMATTERS.CANCEL.name, () => {
    test.each([
        {
            name: "a stat decrease",
            status: {
                kind: ESpellEffectKind.STAT,
                stat: EStat.RECEIVED_SPELL_DAMAGE,
                statChange: EStatChange.DECREASE,
            },
            expected: 'Cancels "decreases Received Spell Damage by X%" effects',
        },
        {
            name: "a stat increase",
            status: { kind: ESpellEffectKind.STAT, stat: EStat.ATK, statChange: EStatChange.INCREASE },
            expected: 'Cancels "increases Atk by X%" effects',
        },
        {
            name: "a stat limit",
            status: { kind: ESpellEffectKind.STAT, stat: EStat.HP, statChange: EStatChange.LIMIT },
            expected: 'Cancels "limits HP to X%" effects',
        },
        {
            name: "damage over time",
            status: { kind: ESpellEffectKind.REPEAT, effectKind: ESpellEffectKind.DAMAGE },
            expected: 'Cancels "deals X damage Y times" effects',
        },
        {
            name: "healing over time",
            status: { kind: ESpellEffectKind.REPEAT, effectKind: ESpellEffectKind.HEAL },
            expected: 'Cancels "restores X HP Y times" effects',
        },
    ] satisfies { name: string; status: TStatusEffectMatch; expected: string }[])(
        "describes canceling $name",
        (testCase) => {
            expect(
                SPELL_EFFECT_DESCRIPTION_FORMATTERS.CANCEL(
                    { kind: ESpellEffectKind.CANCEL, target: ESpellEffectTarget.ANY, status: testCase.status },
                    { shape: SINGLE_TILE_SHAPE },
                    false,
                ),
            ).toBe(testCase.expected);
        },
    );

    test("describes the shape and target when a cancellation targets an area around the user", () => {
        expect(
            SPELL_EFFECT_DESCRIPTION_FORMATTERS.CANCEL(
                {
                    kind: ESpellEffectKind.CANCEL,
                    target: ESpellEffectTarget.SELF,
                    shapeOverride: CROSS_SHAPE,
                    status: { kind: ESpellEffectKind.REPEAT, effectKind: ESpellEffectKind.DAMAGE },
                },
                { shape: SINGLE_TILE_SHAPE },
                false,
            ),
        ).toBe('Cancels "deals X damage Y times" effects for targets on a 3x3 cross centered around user');
    });
});
