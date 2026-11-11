import type EAdminResultKind from "./EAdminResultKind.ts";
import type TAdminResultOfKind from "./TAdminResultOfKind.ts";

type TAdminResultTypes = {
    addLfgRole: TAdminResultOfKind<
        | EAdminResultKind.LFG_ROLE_ADDED
        | EAdminResultKind.LFG_ROLE_ALREADY_EXISTS
        | EAdminResultKind.LFG_ROLE_LIMIT_REACHED
        | EAdminResultKind.LFG_ROLE_CANNOT_BE_EVERYONE
    >;
    clearLfgChannel: TAdminResultOfKind<EAdminResultKind.LFG_CHANNEL_CLEARED>;
    clearLfgRolePingCooldown: TAdminResultOfKind<EAdminResultKind.LFG_ROLE_PING_COOLDOWN_CLEARED>;
    getGuildConfig: TAdminResultOfKind<EAdminResultKind.LFG_GET_CONFIG>;
    getLfgRoleConfig: TAdminResultOfKind<EAdminResultKind.LFG_GET_ROLE_CONFIG>;
    removeLfgRole: TAdminResultOfKind<EAdminResultKind.LFG_ROLE_REMOVED | EAdminResultKind.LFG_ROLE_NOT_FOUND>;
    setLfgChannel: TAdminResultOfKind<EAdminResultKind.LFG_CHANNEL_SET>;
    setLfgRoleLastPingedAt: void;
    setLfgRolePingCooldown: TAdminResultOfKind<EAdminResultKind.LFG_ROLE_PING_COOLDOWN_SET>;
};

export default TAdminResultTypes;
