import type { TUseCaseIdsByFeature } from "../useCaseIds.ts";
import type { TUseCasesByName } from "../useCaseSignatures.types.ts";

export type TAdminUseCases = TUseCasesByName<TUseCaseIdsByFeature["admin"]>;
