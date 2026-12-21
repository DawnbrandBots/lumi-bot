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
}

type TAdminCommandResultPayloads = {
    [EAdminCommandResultKind.APPLICATION_RESULT]: { readonly result: TAdminResult };
    [EAdminCommandResultKind.INVALID_ACTION]: { readonly actions: readonly string[] };
    [EAdminCommandResultKind.MISSING_VALUE]: { readonly value: "channel" | "role" | "minutes" };
    [EAdminCommandResultKind.CHANNEL_HELP]: { readonly channel: string | null | undefined };
    [EAdminCommandResultKind.ROLE_HELP]: { readonly roles: readonly string[] };
    [EAdminCommandResultKind.COOLDOWN_HELP]: { readonly minutes: number | null | undefined };
} & {
    [Kind in EAdminCommandResultKind.INVALID_CHANNEL_TYPE | EAdminCommandResultKind.INVALID_OPTIONS]: unknown;
};

export type TAdminCommandResult<Kind extends EAdminCommandResultKind = EAdminCommandResultKind> = {
    [Selected in Kind]: { readonly kind: Selected } & TAdminCommandResultPayloads[Selected];
}[Kind];
