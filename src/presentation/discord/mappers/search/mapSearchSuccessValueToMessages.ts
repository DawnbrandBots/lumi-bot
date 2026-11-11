import type { APIEmbed, BaseMessageOptions } from "discord.js";
import type { TSearchSuccessValue } from "../../../../application/search/types.ts";
import type { TSearchEntity, TSearchKind } from "../../../../domain/search/types.ts";
import functify from "../../../../utils/functify.ts";
import type { ISingleEmbedMessageOptions } from "../../message.types.ts";
import mapDiscipleToMessage from "./disciple.ts";
import mapMusicToMessage from "./music.ts";
import mapSpellToMessage from "./spell.ts";
import mapWeaponToMessage from "./weapon.ts";
import mapWeaponSkillToMessage from "./weaponSkill.ts";

type TSearchMapperReturnType = { reply: ISingleEmbedMessageOptions; followUps?: BaseMessageOptions[] };
type ISearchMapper<Kind extends TSearchKind> = (entity: TSearchEntity<Kind>) => TSearchMapperReturnType;
type ISearchMappers = { [Kind in TSearchKind]: ISearchMapper<Kind> };

const SEARCH_MAPPERS: ISearchMappers = {
    disciple: mapDiscipleToMessage,
    weapon: mapWeaponToMessage,
    weaponSkill: mapWeaponSkillToMessage,
    spell: mapSpellToMessage,
    music: mapMusicToMessage,
};
const getSearchMapper = functify(SEARCH_MAPPERS);

export default function mapSearchSuccessValueToMessages<Kind extends TSearchKind>(value: TSearchSuccessValue<Kind>) {
    const footer: APIEmbed["footer"] =
        value.searchItem.aliases.length > 1
            ? { text: `Search aliases: ${value.searchItem.aliases.join(", ")}` }
            : undefined;

    const {
        reply: { embed, ...otherReplyProps },
        followUps,
    } = getSearchMapper(value.kind)(value.entity);
    return { reply: { embed: { ...embed, footer }, ...otherReplyProps }, followUps };
}
