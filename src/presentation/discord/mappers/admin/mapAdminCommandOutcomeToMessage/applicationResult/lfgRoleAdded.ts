import type { EAdminResultKind, TAdminResultOfKind } from "../../../../../../application/admin/types.ts";
import { inlineCode, MessageFlags, roleMention, type InteractionReplyOptions } from "discord.js";
import { LFG_COMMAND_NAME } from "../../../../commands/lfg/constants.ts";
import { LFG_PING_SUBCOMMAND_NAME } from "../../../../commands/lfg/constants.ts";
import { createPositiveMessage } from "../../../../message.ts";

export default function lfgRoleAdded(result: TAdminResultOfKind<EAdminResultKind.LFG_ROLE_ADDED>) {
    return createPositiveMessage<InteractionReplyOptions>({
        embed: {
            description: `${roleMention(result.value.role)} can now be pinged by ${inlineCode(`${LFG_COMMAND_NAME} ${LFG_PING_SUBCOMMAND_NAME}`)}.`,
        },
        flags: [MessageFlags.Ephemeral],
    });
}
