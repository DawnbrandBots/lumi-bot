import type { EAdminResultKind, TAdminResultOfKind } from "../../../../../../application/admin/types.ts";
import { MessageFlags, roleMention, type InteractionReplyOptions } from "discord.js";
import { createErrorMessage } from "../../../../message.ts";

export default function lfgRoleNotFound(result: TAdminResultOfKind<EAdminResultKind.LFG_ROLE_NOT_FOUND>) {
    return createErrorMessage<InteractionReplyOptions>({
        embed: {
            description: `${roleMention(result.value.role)} is not a pingable role.`,
        },
        flags: [MessageFlags.Ephemeral],
    });
}
