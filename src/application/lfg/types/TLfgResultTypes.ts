import type ELfgResultKind from "./ELfgResultKind.ts";
import type TLfgResultValueByKind from "./TLfgResultValueByKind.ts";
import type TLfgResultKinds from "./TLfgResultKinds.ts";
import type TResultTypesFromKinds from "../../utils/TResultTypesFromKinds.ts";

type TLfgResultTypes = TResultTypesFromKinds<TLfgResultKinds, TLfgResultValueByKind, ELfgResultKind>;

export default TLfgResultTypes;
