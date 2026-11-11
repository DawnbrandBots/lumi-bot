import { expect, test } from "vitest";
import formatShadowMusicFor from "../../../../../../../../../../src/presentation/discord/mappers/search/mapSearchResultToMessages/success/mapSearchSuccessValueToMessages/music/formatShadowMusicFor.ts";

test("formats a one-shot iterable", () => {
    const shadowMusicFor = (function* () {
        yield { name: "Kurt" };
        yield { name: "Ennea" };
    })();

    expect(formatShadowMusicFor({ shadowMusicFor, intro: "Shadow music for" })).toBe("Shadow music for Kurt, Ennea.");
});
