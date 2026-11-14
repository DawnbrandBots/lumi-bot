import type { TLfgApplicationResult } from "../../../commands/types/lfg.types.ts";

export type TLfgCaseKind = TLfgApplicationResult["kind"];
export type TLfgCaseArg<Kind extends TLfgCaseKind> = {
    result: Extract<TLfgApplicationResult, { kind: Kind }>;
    callerId: string;
    isPublic?: boolean;
};
