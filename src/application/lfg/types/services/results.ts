import type ELfgResultKind from "../resultKinds.ts";
import type TLfgResultValueByKind from "../resultValueByKind.ts";
import type TLfgServiceResultSpecs from "./resultSpecs.ts";
import type TResultTypesFromKinds from "../../../utils/TResultTypesFromKinds.ts";

type TLfgServiceResultTypes = TResultTypesFromKinds<TLfgServiceResultSpecs, TLfgResultValueByKind, ELfgResultKind>;

export default TLfgServiceResultTypes;
