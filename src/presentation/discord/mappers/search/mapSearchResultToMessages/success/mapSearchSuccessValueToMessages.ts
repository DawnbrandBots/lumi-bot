import type { APIEmbed, BaseMessageOptions } from "discord.js";
import type { TSearchSuccessValue } from "../../../../../../application/search/types.ts";
import type { TSearchEntity, TSearchKind } from "../../../../../../domain/search/types.ts";
import functify from "../../../../../../utils/functify.ts";
import type { ISingleEmbedMessageOptions } from "../../../../message.types.ts";
import disciple from "./mapSearchSuccessValueToMessages/disciple.ts";
import music from "./mapSearchSuccessValueToMessages/music.ts";
import spell from "./mapSearchSuccessValueToMessages/spell.ts";
import weapon from "./mapSearchSuccessValueToMessages/weapon.ts";
import weaponSkill from "./mapSearchSuccessValueToMessages/weaponSkill.ts";

type TSearchMapperReturnType = { reply: ISingleEmbedMessageOptions; followUps?: BaseMessageOptions[] };
type ISearchMapper<Kind extends TSearchKind> = (entity: TSearchEntity<Kind>) => TSearchMapperReturnType;
type ISearchMappers = { [Kind in TSearchKind]: ISearchMapper<Kind> };

const SEARCH_MAPPERS: ISearchMappers = {
    disciple,
    weapon,
    weaponSkill,
    spell,
    music,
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
