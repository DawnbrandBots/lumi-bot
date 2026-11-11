import { describe, expect, test } from "vitest";
import baseAtk from "../../../../../../src/domain/game/rules/disciple/baseAtk.ts";

describe(baseAtk.name, () => {
    test.each([
        [{ baseAtkByRange: { 1: 42, 2: 28 } }, { range: 1 }, 42],
        [{ baseAtkByRange: { 1: 30, 2: 20 } }, { range: 1 }, 30],
        [{ baseAtkByRange: { 1: 36, 2: 24 } }, { range: 1 }, 36],
        [{ baseAtkByRange: { 1: 36, 2: 24 } }, { range: 2 }, 24],
        [{ baseAtkByRange: { 1: 42, 2: 28 } }, { range: 2 }, 28],
        [{ baseAtkByRange: { 1: 30, 2: 20 } }, { range: 2 }, 20],
    ] as const)("%o, %o => %i", (movementType, weaponType, expected) => {
        expect(baseAtk({ movementType, weaponType })).toBe(expected);
    });
});
