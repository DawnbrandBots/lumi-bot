type TLfgStatusGuildConfig = {
    readonly lfgChannel: string | null;
    readonly lfgRolePingCooldownMinutes: number | null;
    readonly lfgRoles: readonly {
        readonly lastPingedAt: Date | string | null;
        readonly role: string;
    }[];
};

export default TLfgStatusGuildConfig;
