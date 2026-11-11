import type ELfgResultKind from "./ELfgResultKind.ts";
import type TLfgResultValueByKind from "./TLfgResultValueByKind.ts";
import type TResultOfKind from "../../utils/TResultOfKind.ts";

type TLfgResultOfKind<Kind extends ELfgResultKind> = TResultOfKind<TLfgResultValueByKind, Kind>;

export default TLfgResultOfKind;
