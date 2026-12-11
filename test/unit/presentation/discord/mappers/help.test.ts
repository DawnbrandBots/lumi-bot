import { expect, test } from "vitest";
import help from "../../../../../src/presentation/discord/mappers/help.ts";

test("builds the help message", () => {
    expect(help().embeds[0]?.description).toContain("Commands");
});
