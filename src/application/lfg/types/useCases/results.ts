import type ELfgResultKind from "../resultKinds.ts";
import type TLfgResultValueByKind from "../resultValueByKind.ts";
import type TLfgResultKinds from "../resultKindByUseCase.ts";
import type TResultTypesFromKinds from "../../../utils/TResultTypesFromKinds.ts";

type TLfgResultTypes = TResultTypesFromKinds<TLfgResultKinds, TLfgResultValueByKind, ELfgResultKind>;

export default TLfgResultTypes;
