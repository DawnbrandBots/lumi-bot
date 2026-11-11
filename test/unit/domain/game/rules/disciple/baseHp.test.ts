import { describe, expect, test } from "vitest";
import baseHp from "../../../../../../src/domain/game/rules/disciple/baseHp.ts";

describe(baseHp.name, () => {
    test.each([
        [{ baseHp: 80 }, 80],
        [{ baseHp: 88 }, 88],
    ])("%o => %i", (movementType, expected) => {
        expect(baseHp({ movementType })).toBe(expected);
    });
});
