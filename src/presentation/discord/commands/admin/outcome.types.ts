import type { TAdminResult } from "../../../../application/admin/types.ts";

export enum EAdminCommandResultKind {
    APPLICATION_RESULT = "APPLICATION_RESULT",
    INVALID_ACTION = "INVALID_ACTION",
    INVALID_CHANNEL_TYPE = "INVALID_CHANNEL_TYPE",
    INVALID_OPTIONS = "INVALID_OPTIONS",
    MISSING_VALUE = "MISSING_VALUE",
    CHANNEL_HELP = "CHANNEL_HELP",
    ROLE_HELP = "ROLE_HELP",
    COOLDOWN_HELP = "COOLDOWN_HELP",
    NOT_IN_GUILD = "NOT_IN_GUILD",
    MISSING_PERMISSION = "MISSING_PERMISSION",
}

export type TAdminCommandOutcome =
    | { readonly kind: EAdminCommandResultKind.APPLICATION_RESULT; readonly result: TAdminResult }
    | { readonly kind: EAdminCommandResultKind.INVALID_ACTION; readonly actions: readonly string[] }
    | { readonly kind: EAdminCommandResultKind.INVALID_CHANNEL_TYPE }
    | { readonly kind: EAdminCommandResultKind.INVALID_OPTIONS }
    | { readonly kind: EAdminCommandResultKind.MISSING_VALUE; readonly value: "channel" | "role" | "minutes" }
    | { readonly kind: EAdminCommandResultKind.CHANNEL_HELP; readonly channel: string | null | undefined }
    | { readonly kind: EAdminCommandResultKind.ROLE_HELP; readonly roles: readonly string[] }
    | { readonly kind: EAdminCommandResultKind.COOLDOWN_HELP; readonly minutes: number | null | undefined }
    | { readonly kind: EAdminCommandResultKind.NOT_IN_GUILD }
    | { readonly kind: EAdminCommandResultKind.MISSING_PERMISSION };
