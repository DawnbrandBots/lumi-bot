import { expect, test } from "vitest";
import help from "../../../../../src/presentation/discord/commands/help.ts";

test("builds the help outcome", () => {
    expect(help()).toEqual({ kind: "HELP" });
});
