import { describe, expect, test } from "vitest";
import music from "../../../../../../src/presentation/discord/mappers/search/music.ts";
import { MUSIC } from "./music.fixtures.ts";

describe(music.name, () => {
    test.each([
        ["with a URL and linked disciple", MUSIC],
        [
            "without a URL",
            {
                ...MUSIC,
                url: null,
            },
        ],
        [
            "without linked disciples",
            {
                ...MUSIC,
                shadowMusicFor: [],
            },
        ],
    ])("%s", (_, input) => {
        expect(music(input)).toMatchSnapshot();
    });
});
