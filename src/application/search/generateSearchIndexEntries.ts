import type { TSearchIndexEntry } from "../../domain/search/types.ts";
import { SEARCH_ALIAS_GENERATORS, type TSearchAliasEntities } from "./searchAliases.ts";
import toSearchIndexEntry from "./searchAliases/toSearchIndexEntry.ts";

export default function generateSearchIndexEntries(entities: TSearchAliasEntities): TSearchIndexEntry[] {
    return [
        ...entities.weapon.map((weapon) =>
            toSearchIndexEntry({
                entity: weapon,
                aliases: [
                    ...SEARCH_ALIAS_GENERATORS.weapon.standalone(weapon),
                    ...SEARCH_ALIAS_GENERATORS.weapon.relative(weapon),
                ],
            }),
        ),
        ...entities.disciple.map((disciple) =>
            toSearchIndexEntry({
                entity: disciple,
                aliases: [
                    ...SEARCH_ALIAS_GENERATORS.disciple.standalone(disciple),
                    ...SEARCH_ALIAS_GENERATORS.disciple.relative(disciple),
                ],
            }),
        ),
        ...entities.weaponSkill.map((weaponSkill) =>
            toSearchIndexEntry({
                entity: weaponSkill,
                aliases: [
                    ...SEARCH_ALIAS_GENERATORS.weaponSkill.standalone(weaponSkill),
                    ...SEARCH_ALIAS_GENERATORS.weaponSkill.relative(weaponSkill),
                ],
            }),
        ),
        ...entities.spell.map((spell) =>
            toSearchIndexEntry({
                entity: spell,
                aliases: [
                    ...SEARCH_ALIAS_GENERATORS.spell.standalone(spell),
                    ...SEARCH_ALIAS_GENERATORS.spell.relative(spell),
                ],
            }),
        ),
        ...entities.music.map((music) =>
            toSearchIndexEntry({
                entity: music,
                aliases: [
                    ...SEARCH_ALIAS_GENERATORS.music.standalone(music),
                    ...SEARCH_ALIAS_GENERATORS.music.relative(music),
                ],
            }),
        ),
    ];
}
