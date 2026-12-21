import { ComponentType } from "discord.js";
import { expect, test } from "vitest";
import seasonPass from "../../../../../../src/presentation/discord/mappers/search/seasonPass.ts";

export const cases = [
    {
        name: "formats a season spanning two years",
        input: {
            kind: "seasonPass",
            id: "IKE",
            name: "Radiant Merc Season Pass",
            disciple: { id: "IKE", name: "Ike", epithet: "Radiant Merc" },
            startDate: "2025-12-27",
            durationDays: 31,
            shadowsWebsiteTopicId: 151,
        },
        expected: {
            reply: [
                {
                    type: ComponentType.TextDisplay,
                    content: "### [Radiant Merc Season Pass](https://shadows.nintendo.com/en-US/topics/151/index.html)",
                },
                {
                    type: ComponentType.TextDisplay,
                    content: "<t:1766815200:f> to <t:1769493540:f> · 31 days\n**Featured disciple**: Ike",
                },
            ],
        },
    },
] as const;

test.each(cases)("$name", ({ input, expected }) => {
    expect(seasonPass(input)).toStrictEqual(expected);
});
