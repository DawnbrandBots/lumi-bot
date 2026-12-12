import type { EUseCaseResultKind } from "../../../../application/useCaseResultKinds.ts";
import type { TLfgResult } from "../../../../application/lfg/types.ts";

export const enum ELfgPresentationResultKind {
    HELP = "HELP",
}

export type TLfgPresentationResult =
    | Exclude<TLfgResult, { readonly kind: EUseCaseResultKind.LFG_ROOM_LIST }>
    | { readonly kind: ELfgPresentationResultKind.HELP };
