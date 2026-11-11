import { subtext } from "discord.js";
import type { IMusic } from "../../../../domain/game/models/music.types.ts";
import formatShadowMusicFor from "./music/formatShadowMusicFor.ts";

export default function mapMusicToMessage(music: IMusic) {
    const shadowMusicFor = formatShadowMusicFor({
        shadowMusicFor: music.shadowMusicFor,
        intro: "Music that plays in Moon Room for Shadow",
    });
    const shadowResultsScreenMusicFor = formatShadowMusicFor({
        shadowMusicFor: music.shadowResultsScreenMusicFor,
        intro: "Music that plays on the battle results screen for Shadow",
    });

    const description = [
        music.url ? undefined : subtext("No known source media for this song :("),
        shadowMusicFor,
        shadowResultsScreenMusicFor,
    ]
        .filter((s) => s != null)
        .join("\n");

    return {
        reply: {
            embed: {
                title: music.name,
                description: description,
            },
        },
        followUps: music.url ? [{ content: subtext(music.url) }] : [],
    };
}
