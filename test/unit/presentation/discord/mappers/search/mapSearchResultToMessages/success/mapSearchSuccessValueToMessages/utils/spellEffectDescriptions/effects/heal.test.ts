import { describe, expect, test } from "vitest";
import {
    ESpellEffectKind,
    ESpellEffectTarget,
} from "../../../../../../../../../../../../src/domain/game/models/spellEffect.types.ts";
import { SPELL_EFFECT_DESCRIPTION_FORMATTERS } from "../../../../../../../../../../../../src/presentation/discord/mappers/search/mapSearchResultToMessages/success/mapSearchSuccessValueToMessages/utils/spellEffectDescriptions.ts";
import { EUnitSelectorProperty } from "../../../../../../../../../../../../src/domain/game/models/unitSelector.types.ts";
import { FIXED_VALUE_UNIT, SINGLE_TILE_SHAPE } from "../utils.ts";

describe(SPELL_EFFECT_DESCRIPTION_FORMATTERS.HEAL.name, () => {
    test("describes healing effectiveness", () => {
        expect(
            SPELL_EFFECT_DESCRIPTION_FORMATTERS.HEAL({
                effect: {
                    kind: ESpellEffectKind.HEAL,
                    amount: {
                        base: 40,
                        unit: FIXED_VALUE_UNIT,
                        effectiveness: [
                            {
                                base: 70,
                                appliesTo: {
                                    property: EUnitSelectorProperty.MOVEMENT_TYPE,
                                    value: { name: "Armored" },
                                },
                            },
                        ],
                    },
                    target: ESpellEffectTarget.SELF,
                },
                spell: { shape: SINGLE_TILE_SHAPE },
                inline: false,
            }),
        ).toBe("Restores 40 HP to user (70 for Armored units)");
    });
});
