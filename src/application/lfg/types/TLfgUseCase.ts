import type { MaybePromise } from "../../../utils/types.ts";
import type TLfgUseCaseDependencies from "./TLfgUseCaseDependencies.ts";

type TLfgUseCase<Arg, Return> = (dependencies: TLfgUseCaseDependencies, arg: Arg) => MaybePromise<Return>;

export default TLfgUseCase;
