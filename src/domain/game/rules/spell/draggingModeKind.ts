import type { TSpellDraggingModeKind } from "../../models/spell.types.ts";
import { ESpellDraggingModeKind } from "../../models/spell.types.ts";
import type { TSpellEffectTargetKind } from "../../models/spellEffect.types.ts";
import { ESpellEffectTarget } from "../../models/spellEffect.types.ts";

export default function draggingModeKind(targets: readonly TSpellEffectTargetKind[]): TSpellDraggingModeKind {
    return targets.every((target) => target === ESpellEffectTarget.SELF)
        ? ESpellDraggingModeKind.SELF
        : ESpellDraggingModeKind.ANY;
}
