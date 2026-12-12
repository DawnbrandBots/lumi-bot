import type { TUseCaseIdsByFeature } from "../useCaseIds.ts";
import type { TUseCasesByName } from "../useCaseSignatures.types.ts";

export type TLfgUseCases = TUseCasesByName<TUseCaseIdsByFeature["lfg"]>;
export default TLfgUseCases;
