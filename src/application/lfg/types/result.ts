import type ELfgResultKind from "./resultKinds.ts";
import type TLfgResultOfKind from "./resultOfKind.ts";

type TLfgResult = { [Kind in ELfgResultKind]: TLfgResultOfKind<Kind> }[ELfgResultKind];

export default TLfgResult;
