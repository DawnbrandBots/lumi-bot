import type TLfgCommandResult from "../../../commands/lfg/result.ts";

export type TLfgCommandCaseArg<Kind extends TLfgCommandResult["kind"]> = {
    readonly result: Extract<TLfgCommandResult, { kind: Kind }>;
    readonly callerId: string;
    readonly isPublic?: boolean;
};
