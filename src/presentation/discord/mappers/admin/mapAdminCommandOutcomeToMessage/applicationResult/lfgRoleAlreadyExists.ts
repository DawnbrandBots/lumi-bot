import { MessageFlags, roleMention, type InteractionReplyOptions } from "discord.js";
import type { EAdminResultKind } from "../../../../../../application/admin/types.ts";
import { type TAdminResultOfKind } from "../../../../../../application/admin/types.ts";
import { createErrorMessage } from "../../../../message.ts";

export default function lfgRoleAlreadyExists(result: TAdminResultOfKind<EAdminResultKind.LFG_ROLE_ALREADY_EXISTS>) {
    return createErrorMessage<InteractionReplyOptions>({
        embed: {
            description: `${roleMention(result.value.role)} is already a pingable role.`,
        },
        flags: [MessageFlags.Ephemeral],
    });
}
