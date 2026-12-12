import type { TUseCaseIdsByFeature } from "../useCaseIds.ts";
import type { TUseCasesByName } from "../useCaseSignatures.types.ts";
import type { TLfgResultTypes } from "./types.ts";

export type TLfgUseCases = TUseCasesByName<TUseCaseIdsByFeature["lfg"], TLfgResultTypes>;
export default TLfgUseCases;
