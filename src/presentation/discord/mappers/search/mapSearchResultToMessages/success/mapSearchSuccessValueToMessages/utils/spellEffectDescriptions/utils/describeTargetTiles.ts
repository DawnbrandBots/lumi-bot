import type { ESpellEffectTileType } from "../../../../../../../../../../domain/game/models/spellEffect.types.ts";
import {
    SPELL_EFFECT_TILE_TYPE_DESCRIPTION_STRINGS,
    type TEffectWithShapeOverrideInput,
    type TSpellEffectDescriptionContext,
} from "../../spellEffectDescriptions.ts";
import effectShape from "./effectShape.ts";
import shouldDescribeShape from "./shouldDescribeShape.ts";

export default function describeTargetTiles(arg: {
    effect: TEffectWithShapeOverrideInput & { readonly onlyOn?: keyof typeof ESpellEffectTileType | null };
    spell: TSpellEffectDescriptionContext;
    inline: boolean;
}): string {
    const tileType = arg.effect.onlyOn ? ` ${SPELL_EFFECT_TILE_TYPE_DESCRIPTION_STRINGS[arg.effect.onlyOn]}` : "";
    const shapeStr = shouldDescribeShape(arg) ? ` on a ${effectShape(arg).name}` : "";

    return `target${tileType} tiles${shapeStr}`;
}
