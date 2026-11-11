import type EAdminResultKind from "./EAdminResultKind.ts";
import type TAdminResultOfKind from "./TAdminResultOfKind.ts";

type TAdminResult = {
    [Kind in EAdminResultKind]: TAdminResultOfKind<Kind>;
}[EAdminResultKind];

export default TAdminResult;
