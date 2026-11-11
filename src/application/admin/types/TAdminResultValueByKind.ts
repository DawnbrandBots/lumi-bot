import type EAdminResultKind from "./EAdminResultKind.ts";
import type TAdminGuildConfig from "./TAdminGuildConfig.ts";
import type TAdminLfgRoleConfig from "./TAdminLfgRoleConfig.ts";

type TAdminResultValueByKind = {
    [EAdminResultKind.LFG_CHANNEL_SET]: { readonly channel: string };
    [EAdminResultKind.LFG_ROLE_PING_COOLDOWN_SET]: { readonly minutes: number };
    [EAdminResultKind.LFG_ROLE_ADDED]: { readonly role: string };
    [EAdminResultKind.LFG_ROLE_REMOVED]: { readonly role: string };
    [EAdminResultKind.LFG_ROLE_ALREADY_EXISTS]: { readonly role: string };
    [EAdminResultKind.LFG_ROLE_NOT_FOUND]: { readonly role: string };
    [EAdminResultKind.LFG_GET_CONFIG]: TAdminGuildConfig | null;
    [EAdminResultKind.LFG_GET_ROLE_CONFIG]: TAdminLfgRoleConfig | null;
} & {
    [
        _ in
            | EAdminResultKind.LFG_CHANNEL_CLEARED
            | EAdminResultKind.LFG_ROLE_PING_COOLDOWN_CLEARED
            | EAdminResultKind.LFG_ROLE_LIMIT_REACHED
            | EAdminResultKind.LFG_ROLE_CANNOT_BE_EVERYONE
    ]: never;
};

export default TAdminResultValueByKind;
