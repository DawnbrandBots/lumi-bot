import type { TLfgPresentationResult } from "../../commands/types/lfg.types.ts";

export type TLfgCaseKind = TLfgPresentationResult["kind"];
export type TLfgCaseArg<Kind extends TLfgCaseKind> = {
    result: Extract<TLfgPresentationResult, { kind: Kind }>;
    callerId: string;
    isPublic?: boolean;
};
