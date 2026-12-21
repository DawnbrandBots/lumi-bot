import { bold, time, TimestampStyles } from "discord.js";
import type { ISeasonPass } from "../../../../domain/game/models/seasonPass.types.ts";
import shadowsTopicUrl from "../../../../utils/shadowsTopicUrl.ts";

const DAY_DURATION_FORMAT = new Intl.NumberFormat("en-US", { style: "unit", unit: "day", unitDisplay: "long" });

export default function seasonPass(pass: ISeasonPass) {
    const start = new Date(pass.startDate);
    const end = new Date(start);
    end.setUTCDate(end.getUTCDate() + pass.durationDays);
    const range = `${time(start, TimestampStyles.LongDate)} to ${time(end, TimestampStyles.LongDate)}`;
    const description = [
        `${range} · ${DAY_DURATION_FORMAT.format(pass.durationDays)}`,
        `${bold("Featured disciple")}: ${pass.disciple.name}`,
    ].join("\n");
    return {
        reply: {
            embed: {
                title: pass.name,
                url: shadowsTopicUrl({ locale: "en-US", topicId: pass.shadowsWebsiteTopicId }),
                description,
            },
        },
    };
}
