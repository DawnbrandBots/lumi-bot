import { bold, ComponentType, heading, HeadingLevel, hyperlink, time, TimestampStyles } from "discord.js";
import { DAILY_RESET_HOUR_UTC } from "../../../../domain/game/constants.ts";
import fireEmblemWikiSeasonPassBannerUrl from "../../../../utils/fireEmblemWikiSeasonPassBannerUrl.ts";
import shadowsTopicUrl from "../../../../utils/shadowsTopicUrl.ts";
import type { ISearchMapper } from "../search.ts";

const DAY_DURATION_FORMAT = new Intl.NumberFormat("en-US", { style: "unit", unit: "day", unitDisplay: "long" });

const seasonPass: ISearchMapper<"seasonPass"> = (pass) => {
    const start = new Date(pass.startDate);
    start.setUTCHours(DAILY_RESET_HOUR_UTC, 0, 0, 0);
    const end = new Date(start);
    end.setUTCDate(end.getUTCDate() + pass.durationDays);
    end.setUTCMinutes(end.getUTCMinutes() - 1);
    const range = `${time(start, TimestampStyles.LongDateShortTime)} to ${time(end, TimestampStyles.LongDateShortTime)}`;
    const description = [
        `${range} · ${DAY_DURATION_FORMAT.format(pass.durationDays)}`,
        `${bold("Featured disciple")}: ${pass.disciple.name}`,
    ].join("\n");
    const url = shadowsTopicUrl({ locale: "en-US", topicId: pass.shadowsWebsiteTopicId });
    return {
        reply: [
            { type: ComponentType.TextDisplay, content: heading(hyperlink(pass.name, url), HeadingLevel.Three) },
            {
                type: ComponentType.MediaGallery,
                items: [
                    {
                        media: {
                            url: fireEmblemWikiSeasonPassBannerUrl(pass.disciple.epithet),
                        },
                        description: `Promotional banner for ${pass.name}`,
                    },
                ],
            },
            { type: ComponentType.TextDisplay, content: description },
        ],
    };
};

export default seasonPass;
