import { expect, test } from "vitest";
import {
    ESpellDraggingModeKind,
    ESpellEffectsKind,
} from "../../../../../../../../../../src/domain/game/models/spell.types.ts";
import formatSpellDraggingMode from "../../../../../../../../../../src/presentation/discord/mappers/search/mapSearchResultToMessages/success/mapSearchSuccessValueToMessages/spell/formatSpellDraggingMode.ts";

test.each([
    {
        draggingMode: { kind: ESpellEffectsKind.NORMAL, draggingMode: ESpellDraggingModeKind.SELF },
        expected: "self-targeting",
    },
    {
        draggingMode: { kind: ESpellEffectsKind.NORMAL, draggingMode: ESpellDraggingModeKind.ANY },
        expected: null,
    },
    {
        draggingMode: {
            kind: ESpellEffectsKind.FORM_BASED,
            light: ESpellDraggingModeKind.SELF,
            shadow: ESpellDraggingModeKind.ANY,
        },
        expected: "self-targeting (light form only)",
    },
])("formats dragging mode $expected", (arg) => {
    expect(formatSpellDraggingMode(arg.draggingMode)).toBe(arg.expected);
});
