import type { ELfgResultKind, TLfgResult } from "../../../../application/lfg/types.ts";

export const enum ELfgPresentationResultKind {
    HELP = "HELP",
}

export type TLfgPresentationResult =
    | Exclude<TLfgResult, { readonly kind: ELfgResultKind.ROOM_LIST }>
    | { readonly kind: ELfgPresentationResultKind.HELP };
