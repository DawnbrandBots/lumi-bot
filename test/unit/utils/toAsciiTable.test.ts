import { expect, test } from "vitest";
import toAsciiTable from "../../../src/utils/toAsciiTable.ts";

test("formats headers and rows", () => {
    expect(
        toAsciiTable({
            data: [
                ["Level", 1],
                ["HP", 80],
            ],
            cellPadding: 2,
        }),
    ).toBe("Level |  1\n──────┼───\nHP    | 80");
});
