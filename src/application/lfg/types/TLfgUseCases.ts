import type { MaybePromise } from "../../../utils/types.ts";
import type TLfgResultTypes from "./TLfgResultTypes.ts";
import type TLfgUseCaseArgs from "./TLfgUseCaseArgs.ts";

type TLfgUseCases = {
    readonly [Name in keyof TLfgUseCaseArgs]: (arg: TLfgUseCaseArgs[Name]) => MaybePromise<TLfgResultTypes[Name]>;
};

export default TLfgUseCases;
