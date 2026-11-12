import type EAdminResultKind from "../resultKinds.ts";
import type TAdminResultValueByKind from "../resultValueByKind.ts";
import type TAdminResultKinds from "../resultKindByUseCase.ts";
import type TResultTypesFromKinds from "../../../utils/TResultTypesFromKinds.ts";

type TAdminResultTypes = TResultTypesFromKinds<TAdminResultKinds, TAdminResultValueByKind, EAdminResultKind>;

export default TAdminResultTypes;
