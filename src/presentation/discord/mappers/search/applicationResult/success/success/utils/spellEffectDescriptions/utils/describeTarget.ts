import type { PickDeep } from "type-fest";
import {
    ESpellEffectKind,
    ESpellEffectTarget,
    type ISpellEffect,
} from "../../../../../../../../../../domain/game/models/spellEffect.types.ts";
import {
    SPELL_EFFECT_TARGET_DESCRIPTION_STRINGS,
    type TEffectWithShapeOverrideInput,
    type TSpellEffectDescriptionContext,
    type TSpellEffectTargetInput,
} from "../../spellEffectDescriptions.ts";
import describeTargetTiles from "./describeTargetTiles.ts";
import effectShape from "./effectShape.ts";
import shouldDescribeShape from "./shouldDescribeShape.ts";

export default function describeTarget(arg: {
    effect: PickDeep<ISpellEffect, "kind"> & TEffectWithShapeOverrideInput & { target?: TSpellEffectTargetInput };
    spell: TSpellEffectDescriptionContext;
    inline?: boolean;
}): string | null {
    if (!arg.effect.target) {
        return null;
    }

    const inline = arg.inline ?? false;
    const shape = effectShape(arg);
    const includeShape = shouldDescribeShape({ effect: arg.effect, inline });

    if (arg.effect.target === ESpellEffectTarget.SELF && shape.isAoe) {
        return `targets ${includeShape ? `on a ${shape.name}` : "in shape"} centered around user`;
    }

    if (arg.effect.kind === ESpellEffectKind.TILE) {
        return describeTargetTiles({ effect: arg.effect, spell: arg.spell, inline });
    }

    if (arg.effect.target === ESpellEffectTarget.ANY && includeShape) {
        return `${SPELL_EFFECT_TARGET_DESCRIPTION_STRINGS[arg.effect.target]} on a ${shape.name}`;
    }

    return SPELL_EFFECT_TARGET_DESCRIPTION_STRINGS[arg.effect.target];
}
