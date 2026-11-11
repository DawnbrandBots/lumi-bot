import type { TSearchEntity, TSearchIndexEntry, TSearchKind } from "../../../domain/search/types.ts";

type TSearchSuccessValue<Kind extends TSearchKind> = {
    readonly kind: Kind;
    readonly entity: TSearchEntity<Kind>;
    readonly searchItem: TSearchIndexEntry<Kind>;
};

export default TSearchSuccessValue;
