import { expect, test } from "vitest";
import rowToStr from "../../../../src/utils/toAsciiTable/rowToStr.ts";

test("pads the row header and values", () => {
    expect(rowToStr({ row: ["HP", 80], rowHeaderPadding: 6, cellPadding: 2 })).toBe("HP    | 80");
});
