import { describe, expect, test } from "vitest";
import musicToMessage from "../../../../../../../../../src/presentation/discord/mappers/search/applicationResult/success/success/music.ts";
import { MUSIC } from "../../../music.fixtures.ts";

describe(musicToMessage.name, () => {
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
    ])("%s", (_, music) => {
        expect(musicToMessage(music)).toMatchSnapshot();
    });
});
