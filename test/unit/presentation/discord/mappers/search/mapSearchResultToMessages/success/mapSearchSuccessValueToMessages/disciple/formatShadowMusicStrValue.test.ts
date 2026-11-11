import { expect, test } from "vitest";
import formatShadowMusicStrValue from "../../../../../../../../../../src/presentation/discord/mappers/search/mapSearchResultToMessages/success/mapSearchSuccessValueToMessages/disciple/formatShadowMusicStrValue.ts";

test.each([
    { music: { name: "Theme", url: "https://example.com/theme" }, expected: "[Theme](https://example.com/theme)" },
    { music: { name: "Theme", url: null }, expected: "Theme" },
])("formats music with URL $music.url", (arg) => {
    expect(formatShadowMusicStrValue(arg.music)).toBe(arg.expected);
});
