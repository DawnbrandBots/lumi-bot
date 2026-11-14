import type { IDisciple } from "../../../../../../../../domain/game/models/disciple.types.ts";

export default function formatShadowMusicFor(arg: {
    shadowMusicFor: Iterable<Pick<IDisciple, "name">> | null | undefined;
    intro: string;
}) {
    const shadowMusicForArray = arg.shadowMusicFor && Array.from(arg.shadowMusicFor);

    return shadowMusicForArray && shadowMusicForArray.length
        ? `${arg.intro} ${shadowMusicForArray.map((disciple) => disciple.name).join(", ")}.`
        : null;
}
