import type { ISearchIndexEntry } from "./types.ts";

export default class SearchIndexEntry<Kind extends string> implements ISearchIndexEntry {
    public readonly id: string;
    public readonly kind: Kind;
    public readonly value: string;
    public readonly aliases: string[];

    public constructor(arg: {
        readonly id: string;
        readonly kind: Kind;
        readonly value: string;
        readonly aliases: Iterable<string>;
    }) {
        this.id = arg.id;
        this.kind = arg.kind;
        this.value = arg.value;
        this.aliases = [...arg.aliases];
    }

    public get displayName(): string {
        return this.value;
    }
}
