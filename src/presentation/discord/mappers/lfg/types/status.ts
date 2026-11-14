import type { TLfgStatusGuildConfig } from "../../../../../application/lfg/types.ts";

/** Role config fields needed to render one pingable role's status. */
export type LfgRoleStatus = {
    // TODO: `Date | string | null` because the Mikro-ORM model uses string for date fields
    // I believe this is a symptom of needing to map the Mikro-ORM model to some other representation for use in the LFG feature.
    readonly lastPingedAt?: Date | string | null;
    readonly role: string;
};

/** Guild config fields needed to render the LFG status output. */
export type LfgStatusGuildConfig = Pick<TLfgStatusGuildConfig, "lfgChannel" | "lfgRolePingCooldownMinutes"> & {
    readonly lfgRoles?: Iterable<LfgRoleStatus>;
};
