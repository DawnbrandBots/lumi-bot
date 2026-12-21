import { heading, HeadingLevel, ComponentType, subtext } from "discord.js";
import type { IDisciple } from "../../../../domain/game/models/disciple.types.ts";
import type { ISearchMapper } from "../search.ts";

function formatShadowMusicFor(shadowMusicFor: Iterable<IDisciple> | null | undefined, intro: string) {
    const shadowMusicForArray = shadowMusicFor && Array.from(shadowMusicFor);

    return shadowMusicForArray && shadowMusicForArray.length
        ? `${intro} ${Array.from(shadowMusicFor)
              .map((disciple) => disciple.name)
              .join(", ")}.`
        : null;
}

const mapMusicToMessage: ISearchMapper<"music"> = (music) => {
    const shadowMusicFor = formatShadowMusicFor(music.shadowMusicFor, "Music that plays in Moon Room for Shadow");
    const shadowResultsScreenMusicFor = formatShadowMusicFor(
        music.shadowResultsScreenMusicFor,
        "Music that plays on the battle results screen for Shadow",
    );

    const description = [
        music.url ? undefined : subtext("No known source media for this song :("),
        shadowMusicFor,
        shadowResultsScreenMusicFor,
    ]
        .filter((s) => s != null)
        .join("\n");

    return {
        reply: [
            { type: ComponentType.TextDisplay, content: heading(music.name, HeadingLevel.Three) },
            ...(description ? [{ type: ComponentType.TextDisplay, content: description } as const] : []),
        ],
        followUps: music.url ? [{ content: subtext(music.url) }] : [],
    };
};

export default mapMusicToMessage;
