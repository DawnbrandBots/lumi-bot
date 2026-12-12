import type { TUseCaseIdForFeature } from "../useCaseIds.ts";
import type { TUseCaseResults } from "../useCaseResults.types.ts";

export type TAdminLfgRoleConfig = {
    readonly lastPingedAt: string | null;
    readonly role: string;
};

export type TAdminGuildConfig = {
    readonly lfgChannel: string | null;
    readonly lfgRolePingCooldownMinutes: number | null;
    readonly lfgRoles: readonly TAdminLfgRoleConfig[];
};

export type TAdminResult = TUseCaseResults[TUseCaseIdForFeature<"admin">];
