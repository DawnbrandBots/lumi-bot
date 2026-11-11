import type { TId } from "../../../domain/game/models/base.types.ts";
import type { TSearchKind } from "../../../domain/search/types.ts";
import type ESearchResultKind from "./ESearchResultKind.ts";
import type TSearchSuccess from "./TSearchSuccess.ts";

type TSearchResult<Kind extends TSearchKind = TSearchKind> =
    | TSearchSuccess<Kind>
    | { readonly kind: ESearchResultKind.INPUT_TOO_LONG }
    | { readonly kind: ESearchResultKind.NO_RESULT }
    | {
          readonly kind: ESearchResultKind.FOUND_BY_ENGINE_BUT_NOT_BY_DB;
          readonly value: {
              readonly kind: Kind;
              readonly id: TId;
          };
      };

export default TSearchResult;
