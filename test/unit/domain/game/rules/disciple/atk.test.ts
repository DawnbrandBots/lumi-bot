import { describe, expect, test } from "vitest";
import atk from "../../../../../../src/domain/game/rules/disciple/atk.ts";
import range from "../../../../../../src/utils/range.ts";

const LEVELS = Array.from(range({ start: 1, end: 12 }));

describe(atk.name, () => {
    test.each([
        [42, [42, 46, 50, 54, 58, 63, 67, 71, 75, 79, 84]],
        [30, [30, 33, 36, 39, 42, 45, 48, 51, 54, 57, 60]],
        [36, [36, 39, 43, 46, 50, 54, 57, 61, 64, 68, 72]],
        [24, [24, 26, 28, 31, 33, 36, 38, 40, 43, 45, 48]],
        [28, [28, 30, 33, 36, 39, 42, 44, 47, 50, 53, 56]],
        [20, [20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40]],
    ])("%i", (baseAtk, expected) => {
        expect(LEVELS.map((level) => atk({ discipleData: { baseAtk }, level }))).toEqual(expected);
    });
});
