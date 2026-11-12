import type EAdminResultKind from "./resultKinds.ts";
import type TAdminResultValueByKind from "./resultValueByKind.ts";
import type TResultOfKind from "../../utils/TResultOfKind.ts";

type TAdminResultOfKind<Kind extends EAdminResultKind> = TResultOfKind<TAdminResultValueByKind, Kind>;

export default TAdminResultOfKind;
