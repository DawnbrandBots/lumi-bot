import type { MaybePromise } from "../../../utils/types.ts";
import type TLfgServiceArgs from "./services/args.ts";
import type TLfgServiceResultTypes from "./services/results.ts";

type TLfgServices = {
    readonly [Name in keyof TLfgServiceArgs]: (
        arg: TLfgServiceArgs[Name],
    ) => MaybePromise<TLfgServiceResultTypes[Name]>;
};

export default TLfgServices;
