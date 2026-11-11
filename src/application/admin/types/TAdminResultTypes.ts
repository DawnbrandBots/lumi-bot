import type EAdminResultKind from "./EAdminResultKind.ts";
import type TAdminResultValueByKind from "./TAdminResultValueByKind.ts";
import type TAdminResultKinds from "./TAdminResultKinds.ts";
import type TResultTypesFromKinds from "../../utils/TResultTypesFromKinds.ts";

type TAdminResultTypes = TResultTypesFromKinds<TAdminResultKinds, TAdminResultValueByKind, EAdminResultKind>;

export default TAdminResultTypes;
