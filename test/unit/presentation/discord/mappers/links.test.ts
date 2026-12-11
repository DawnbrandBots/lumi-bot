import { expect, test } from "vitest";
import links from "../../../../../src/presentation/discord/mappers/links.ts";

test("builds the links message", () => {
    expect(links().embeds[0]?.description).toContain("Official Website");
});
