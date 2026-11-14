import type { TSearchUseCases } from "../../../../application/search/useCases.types.ts";
import type ESearchCommandResultKind from "./resultKinds.ts";

type TSearchCommandResult = {
    readonly kind: ESearchCommandResultKind.APPLICATION_RESULT;
    readonly result: Awaited<ReturnType<TSearchUseCases["resolveSearchInput"]>>;
    readonly showResponse: boolean;
};

export default TSearchCommandResult;
