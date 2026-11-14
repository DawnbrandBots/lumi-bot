import { hyperlink } from "discord.js";
import type { IMusic } from "../../../../../../../../domain/game/models/music.types.ts";

export default function formatShadowMusicStrValue(music: Pick<IMusic, "name" | "url">) {
    return music.url ? hyperlink(music.name, music.url) : music.name;
}
