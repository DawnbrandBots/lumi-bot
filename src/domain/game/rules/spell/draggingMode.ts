import type { ISpell } from "../../models/spell.types.ts";
import { ESpellEffectsKind } from "../../models/spell.types.ts";
import type { TRootSpellEffect } from "../../models/spellEffect.types.ts";
import draggingModeKind from "./draggingModeKind.ts";

export default function draggingMode(spell: Pick<ISpell, "effects">): ISpell["draggingMode"] {
    const mapEffects = (effects: readonly Pick<TRootSpellEffect, "target">[]) =>
        draggingModeKind(effects.map((effect) => effect.target!));

    if (spell.effects.kind === ESpellEffectsKind.NORMAL) {
        return {
            kind: ESpellEffectsKind.NORMAL,
            draggingMode: mapEffects(spell.effects.effects),
        };
    }

    return {
        kind: ESpellEffectsKind.FORM_BASED,
        light: mapEffects(spell.effects.light),
        shadow: mapEffects(spell.effects.shadow),
    };
}
