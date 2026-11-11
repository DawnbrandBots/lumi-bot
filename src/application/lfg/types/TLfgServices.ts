import type { MaybePromise } from "../../../utils/types.ts";
import type TLfgServiceArgs from "./TLfgServiceArgs.ts";
import type TLfgServiceResultTypes from "./TLfgServiceResultTypes.ts";

type TLfgServices = {
    readonly [Name in keyof TLfgServiceArgs]: (
        arg: TLfgServiceArgs[Name],
    ) => MaybePromise<TLfgServiceResultTypes[Name]>;
};

export default TLfgServices;
