import type EAdminResultKind from "./EAdminResultKind.ts";
import type TAdminResultValueByKind from "./TAdminResultValueByKind.ts";
import type TResultOfKind from "../../utils/TResultOfKind.ts";

type TAdminResultOfKind<Kind extends EAdminResultKind> = TResultOfKind<TAdminResultValueByKind, Kind>;

export default TAdminResultOfKind;
