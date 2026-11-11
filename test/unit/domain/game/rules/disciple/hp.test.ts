import { describe, expect, test } from "vitest";
import hp from "../../../../../../src/domain/game/rules/disciple/hp.ts";
import range from "../../../../../../src/utils/range.ts";

const LEVELS = Array.from(range({ start: 1, end: 12 }));

describe(hp.name, () => {
    test.each([
        [80, [80, 88, 96, 104, 112, 120, 128, 136, 144, 152, 160]],
        [88, [88, 96, 105, 114, 123, 132, 140, 149, 158, 167, 176]],
    ])("%i", (baseHp, expected) => {
        expect(LEVELS.map((level) => hp({ discipleData: { baseHp }, level }))).toEqual(expected);
    });
});
