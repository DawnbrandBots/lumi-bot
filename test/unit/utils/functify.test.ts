import { expect, expectTypeOf, test } from "vitest";
import functify from "../../../src/utils/functify.ts";

test("returns the value associated with each key", () => {
    const getValue = functify({ alpha: 1, beta: "two" });

    expect(getValue("alpha")).toBe(1);
    expect(getValue("beta")).toBe("two");
    expectTypeOf(getValue("alpha")).toEqualTypeOf<1>();
    expectTypeOf(getValue("beta")).toEqualTypeOf<"two">();
});
