import {
    ESpellEffectKind,
    type IStatusEffect,
} from "../../../../../../../../../../../domain/game/models/spellEffect.types.ts";
import type { TRootSpellEffectInput, TSpellEffectDescriptionInputMap } from "../../../spellEffectDescriptions.ts";

export default function isStatusEffect(
    effect: TRootSpellEffectInput,
): effect is IStatusEffect | TSpellEffectDescriptionInputMap["STATUS"] {
    return effect.kind === ESpellEffectKind.STATUS;
}
