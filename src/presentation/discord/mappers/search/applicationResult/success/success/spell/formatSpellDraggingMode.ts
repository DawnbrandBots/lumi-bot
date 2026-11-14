import {
    ESpellDraggingModeKind,
    ESpellEffectsKind,
    type ISpell,
} from "../../../../../../../../domain/game/models/spell.types.ts";

export default function formatSpellDraggingMode(draggingMode: ISpell["draggingMode"]): string | null {
    if (draggingMode.kind === ESpellEffectsKind.NORMAL) {
        return draggingMode.draggingMode === ESpellDraggingModeKind.SELF ? "self-targeting" : null;
    }

    if (draggingMode.light === ESpellDraggingModeKind.SELF && draggingMode.shadow === ESpellDraggingModeKind.SELF) {
        return "self-targeting";
    }

    const maybeSideWithSelfTargetingDraggingMode = (["light", "shadow"] as const).find(
        (side) => draggingMode[side] === ESpellDraggingModeKind.SELF,
    );
    if (!maybeSideWithSelfTargetingDraggingMode) {
        return null;
    }

    return `self-targeting (${maybeSideWithSelfTargetingDraggingMode} form only)`;
}
