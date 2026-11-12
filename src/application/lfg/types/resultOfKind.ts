import type ELfgResultKind from "./resultKinds.ts";
import type TLfgResultValueByKind from "./resultValueByKind.ts";
import type TResultOfKind from "../../utils/TResultOfKind.ts";

type TLfgResultOfKind<Kind extends ELfgResultKind> = TResultOfKind<TLfgResultValueByKind, Kind>;

export default TLfgResultOfKind;
