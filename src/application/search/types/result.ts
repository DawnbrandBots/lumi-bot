import type { TId } from "../../../domain/game/models/base.types.ts";
import type { TSearchEntity, TSearchIndexEntry, TSearchKind } from "../../../domain/search/types.ts";
import type ESearchResultKind from "./resultKinds.ts";

type TSearchResult<Kind extends TSearchKind = TSearchKind> =
    | {
          readonly kind: ESearchResultKind.SUCCESS;
          readonly value: {
              readonly kind: Kind;
              readonly entity: TSearchEntity<Kind>;
              readonly searchItem: TSearchIndexEntry<Kind>;
          };
      }
    | { readonly kind: ESearchResultKind.INPUT_TOO_LONG }
    | { readonly kind: ESearchResultKind.NO_RESULT }
    | {
          readonly kind: ESearchResultKind.FOUND_BY_ENGINE_BUT_NOT_BY_DB;
          readonly value: {
              readonly kind: Kind;
              readonly id: TId;
          };
      };

export type TSearchSuccessValue<Kind extends TSearchKind> = Extract<
    TSearchResult<Kind>,
    { readonly kind: ESearchResultKind.SUCCESS }
>["value"];

export default TSearchResult;
