import type ELfgResultKind from "./ELfgResultKind.ts";
import type TLfgResultOfKind from "./TLfgResultOfKind.ts";

type TLfgResult = { [Kind in ELfgResultKind]: TLfgResultOfKind<Kind> }[ELfgResultKind];

export default TLfgResult;
