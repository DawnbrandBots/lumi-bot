import type EAdminResultKind from "./EAdminResultKind.ts";

type TAdminResultKinds = {
    addLfgRole:
        | EAdminResultKind.LFG_ROLE_ADDED
        | EAdminResultKind.LFG_ROLE_ALREADY_EXISTS
        | EAdminResultKind.LFG_ROLE_LIMIT_REACHED
        | EAdminResultKind.LFG_ROLE_CANNOT_BE_EVERYONE;
    clearLfgChannel: EAdminResultKind.LFG_CHANNEL_CLEARED;
    clearLfgRolePingCooldown: EAdminResultKind.LFG_ROLE_PING_COOLDOWN_CLEARED;
    getGuildConfig: EAdminResultKind.LFG_GET_CONFIG;
    getLfgRoleConfig: EAdminResultKind.LFG_GET_ROLE_CONFIG;
    removeLfgRole: EAdminResultKind.LFG_ROLE_REMOVED | EAdminResultKind.LFG_ROLE_NOT_FOUND;
    setLfgChannel: EAdminResultKind.LFG_CHANNEL_SET;
    setLfgRoleLastPingedAt: void;
    setLfgRolePingCooldown: EAdminResultKind.LFG_ROLE_PING_COOLDOWN_SET;
};

export default TAdminResultKinds;
