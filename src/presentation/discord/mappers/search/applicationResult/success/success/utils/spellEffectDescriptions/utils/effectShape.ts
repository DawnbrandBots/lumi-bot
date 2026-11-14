import type {
    TEffectWithShapeOverrideInput,
    TSpellEffectDescriptionContext,
    TSpellEffectShapeInput,
} from "../../spellEffectDescriptions.ts";

export default function effectShape(arg: {
    effect: TEffectWithShapeOverrideInput;
    spell: TSpellEffectDescriptionContext;
}): TSpellEffectShapeInput {
    return arg.effect.shapeOverride ?? arg.spell.shape;
}
