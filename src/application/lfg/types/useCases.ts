import type { MaybePromise } from "../../../utils/types.ts";
import type TLfgResultTypes from "./useCases/results.ts";
import type TLfgUseCaseArgs from "./useCases/args.ts";

type TLfgUseCases = {
    readonly [Name in keyof TLfgUseCaseArgs]: (arg: TLfgUseCaseArgs[Name]) => MaybePromise<TLfgResultTypes[Name]>;
};

export default TLfgUseCases;
