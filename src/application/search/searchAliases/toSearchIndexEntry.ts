import type { ISearchIndexEntry } from "../../../domain/search/types.ts";

export default function toSearchIndexEntry<Kind extends string>(arg: {
    entity: { readonly id: string; readonly kind: Kind; readonly name: string };
    aliases: Iterable<string>;
}): ISearchIndexEntry & { kind: Kind } {
    return {
        id: arg.entity.id,
        name: arg.entity.name,
        kind: arg.entity.kind,
        aliases: [...arg.aliases],
    };
}
