import { expect, test } from "vitest";
import links from "../../../../../src/presentation/discord/commands/links.ts";

test("builds the links outcome", () => {
    expect(links()).toEqual({ kind: "LINKS" });
});
