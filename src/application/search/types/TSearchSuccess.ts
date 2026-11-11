import type { TSearchKind } from "../../../domain/search/types.ts";
import type ESearchResultKind from "./ESearchResultKind.ts";
import type TSearchSuccessValue from "./TSearchSuccessValue.ts";

type TSearchSuccess<Kind extends TSearchKind = TSearchKind> = {
    readonly kind: ESearchResultKind.SUCCESS;
    readonly value: TSearchSuccessValue<Kind>;
};

export default TSearchSuccess;
