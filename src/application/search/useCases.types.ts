import type { TUseCaseIdsByFeature } from "../useCaseIds.ts";
import type { TUseCasesByName } from "../useCaseSignatures.types.ts";

export type TSearchUseCases = TUseCasesByName<TUseCaseIdsByFeature["search"]>;
export default TSearchUseCases;
