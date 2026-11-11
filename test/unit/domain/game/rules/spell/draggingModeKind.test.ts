import { describe, expect, test } from "vitest";
import { ESpellDraggingModeKind } from "../../../../../../src/domain/game/models/spell.types.ts";
import { ESpellEffectTarget } from "../../../../../../src/domain/game/models/spellEffect.types.ts";
import draggingModeKind from "../../../../../../src/domain/game/rules/spell/draggingModeKind.ts";

describe(draggingModeKind.name, () => {
    test.each([
        [[ESpellEffectTarget.SELF], ESpellDraggingModeKind.SELF],
        [[ESpellEffectTarget.SELF, ESpellEffectTarget.SELF], ESpellDraggingModeKind.SELF],
        [[ESpellEffectTarget.ANY], ESpellDraggingModeKind.ANY],
        [[ESpellEffectTarget.DUAL], ESpellDraggingModeKind.ANY],
        [[ESpellEffectTarget.SELF, ESpellEffectTarget.ANY], ESpellDraggingModeKind.ANY],
    ] as const)("targets %o => %s", (targets, expected) => {
        expect(draggingModeKind(targets)).toBe(expected);
    });
});
