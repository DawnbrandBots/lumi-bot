import type ELfgResultKind from "./ELfgResultKind.ts";
import type TLfgResultValueByKind from "./TLfgResultValueByKind.ts";
import type TLfgServiceResultSpecs from "./TLfgServiceResultSpecs.ts";
import type TResultTypesFromKinds from "../../utils/TResultTypesFromKinds.ts";

type TLfgServiceResultTypes = TResultTypesFromKinds<TLfgServiceResultSpecs, TLfgResultValueByKind, ELfgResultKind>;

export default TLfgServiceResultTypes;
