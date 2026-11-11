import { describe, expect, test } from "vitest";
import { ESpellEffectKind } from "../../../../../../../../../../../../src/domain/game/models/spellEffect.types.ts";
import { SPELL_EFFECT_DESCRIPTION_FORMATTERS } from "../../../../../../../../../../../../src/presentation/discord/mappers/search/mapSearchResultToMessages/success/mapSearchSuccessValueToMessages/utils/spellEffectDescriptions.ts";
import { SINGLE_TILE_SHAPE } from "../utils.ts";

describe(SPELL_EFFECT_DESCRIPTION_FORMATTERS.WARP.name, () => {
    test("describes moving the user", () => {
        expect(
            SPELL_EFFECT_DESCRIPTION_FORMATTERS.WARP({
                effect: { kind: ESpellEffectKind.WARP },
                spell: { shape: SINGLE_TILE_SHAPE },
                inline: false,
            }),
        ).toBe("Moves user to target tile");
    });
});
