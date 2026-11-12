import type EAdminResultKind from "./resultKinds.ts";
import type TAdminResultOfKind from "./resultOfKind.ts";

type TAdminResult = {
    [Kind in EAdminResultKind]: TAdminResultOfKind<Kind>;
}[EAdminResultKind];

export default TAdminResult;
