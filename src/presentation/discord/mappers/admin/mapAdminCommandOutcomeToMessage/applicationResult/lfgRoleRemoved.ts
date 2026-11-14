import type { EAdminResultKind, TAdminResultOfKind } from "../../../../../../application/admin/types.ts";
import { codeBlock, MessageFlags, roleMention, type InteractionReplyOptions } from "discord.js";
import { LFG_COMMAND_NAME } from "../../../../commands/lfg/constants.ts";
import { LFG_PING_SUBCOMMAND_NAME } from "../../../../commands/lfg/constants.ts";
import { createPositiveMessage } from "../../../../message.ts";

export default function lfgRoleRemoved(result: TAdminResultOfKind<EAdminResultKind.LFG_ROLE_REMOVED>) {
    return createPositiveMessage<InteractionReplyOptions>({
        embed: {
            description: `${roleMention(result.value.role)} can no longer be pinged by ${codeBlock(`${LFG_COMMAND_NAME} ${LFG_PING_SUBCOMMAND_NAME}`)}.`,
        },
        flags: [MessageFlags.Ephemeral],
    });
}
