import { expect, test } from "vitest";
import battlePass from "../../../../../../src/presentation/discord/mappers/search/mapBattlePassToMessage.ts";

export const cases = [
    {
        name: "formats a season spanning two years",
        input: {
            kind: "battlePass",
            id: "IKE",
            name: "Radiant Merc Season Pass",
            disciple: { id: "IKE", name: "Ike", epithet: "Radiant Merc" },
            startDate: "2025-12-27",
            durationDays: 31,
            shadowsWebsiteTopicId: 151,
        },
        expected: {
            reply: {
                embed: {
                    title: "Radiant Merc Season Pass",
                    url: "https://shadows.nintendo.com/en-US/topics/151/index.html",
                    description: "<t:1766793600:D> to <t:1769472000:D> · 31 days\n**Featured disciple**: Ike",
                },
            },
        },
    },
] as const;

test.each(cases)("$name", ({ input, expected }) => {
    expect(battlePass(input)).toStrictEqual(expected);
});
