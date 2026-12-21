import { expect, test } from "vitest";
import shadowsTopicUrl from "../../../src/utils/shadowsTopicUrl.ts";

export const cases = [
    {
        name: "builds an English (US) topic URL",
        input: { locale: "en-US", topicId: 104 },
        expected: "https://shadows.nintendo.com/en-US/topics/104/index.html",
    },
] as const;

test.each(cases)("$name", ({ input, expected }) => {
    expect(shadowsTopicUrl(input)).toBe(expected);
});
