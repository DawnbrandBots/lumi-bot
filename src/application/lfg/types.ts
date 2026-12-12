import type { TUseCaseIdForFeature } from "../useCaseIds.ts";
import type { TUseCaseResults } from "../useCaseResults.types.ts";

export type TLfgResult = TUseCaseResults[TUseCaseIdForFeature<"lfg">];

export type TLfgStatusGuildConfig = {
    readonly lfgChannel: string | null;
    readonly lfgRolePingCooldownMinutes: number | null;
    readonly lfgRoles: readonly {
        readonly lastPingedAt: Date | string | null;
        readonly role: string;
    }[];
};
