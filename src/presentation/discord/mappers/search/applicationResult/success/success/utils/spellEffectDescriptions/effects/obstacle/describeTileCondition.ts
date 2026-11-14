import type { ESpellEffectTileType } from "../../../../../../../../../../../domain/game/models/spellEffect.types.ts";
import { SPELL_EFFECT_TILE_TYPE_DESCRIPTION_STRINGS } from "../../../spellEffectDescriptions.ts";

export default function describeTileCondition(effect: {
    readonly onlyOn?: keyof typeof ESpellEffectTileType | null;
}): string {
    if (!effect.onlyOn) {
        return "";
    }

    const tileType = SPELL_EFFECT_TILE_TYPE_DESCRIPTION_STRINGS[effect.onlyOn];
    return ` if it is ${tileType}`;
}
