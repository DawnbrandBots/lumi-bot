import type { EAdminResultKind, TAdminResultOfKind } from "../../../../../../application/admin/types.ts";
import { MessageFlags, roleMention, type InteractionReplyOptions } from "discord.js";
import { ADMIN_LFG_ROLE_NO_VALUE } from "../../../../commands/admin/constants.ts";
import { createNeutralMessage } from "../../../../message.ts";

export default function lfgGetRoleConfig(result: TAdminResultOfKind<EAdminResultKind.LFG_GET_ROLE_CONFIG>) {
    return createNeutralMessage<InteractionReplyOptions>({
        embed: {
            description: result.value ? roleMention(result.value.role) : ADMIN_LFG_ROLE_NO_VALUE,
        },
        flags: [MessageFlags.Ephemeral],
    });
}
