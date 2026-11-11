import { MessageFlags, type InteractionReplyOptions } from "discord.js";
import {
    ADMIN_COMMAND_NAME,
    ADMIN_LFG_ROLE_SUBCOMMAND_NAME,
    ADMIN_ACTION_OPTION_NAME,
    ADMIN_ACTION_ADD,
    ADMIN_ACTION_REMOVE,
    ADMIN_ROLE_OPTION_NAME,
} from "../../commands/admin/constants.ts";
import { LFG_COMMAND_NAME } from "../../commands/lfg/constants.ts";
import { createNeutralMessage } from "../../message.ts";
import formatRoles from "./formatRoles.ts";

export default function mapAdminLfgRoleHelpToMessage(arg: { readonly roles: readonly string[] }) {
    return createNeutralMessage<InteractionReplyOptions>({
        embed: {
            description: [
                "Sets roles pingable by `/lfg ping`.",
                "",
                "**Valid combinations:**",
                `- \`/${ADMIN_COMMAND_NAME} ${LFG_COMMAND_NAME} ${ADMIN_LFG_ROLE_SUBCOMMAND_NAME}\`: Show valid options combinations and current pingable roles.`,
                `- \`/${ADMIN_COMMAND_NAME} ${LFG_COMMAND_NAME} ${ADMIN_LFG_ROLE_SUBCOMMAND_NAME} ${ADMIN_ACTION_OPTION_NAME}:${ADMIN_ACTION_ADD} ${ADMIN_ROLE_OPTION_NAME}:@role\`: Add a ping role.`,
                `- \`/${ADMIN_COMMAND_NAME} ${LFG_COMMAND_NAME} ${ADMIN_LFG_ROLE_SUBCOMMAND_NAME} ${ADMIN_ACTION_OPTION_NAME}:${ADMIN_ACTION_REMOVE} ${ADMIN_ROLE_OPTION_NAME}:@role\`: Remove a ping role.`,
                "",
                `**Current options:**\n${formatRoles(arg.roles)}`,
            ].join("\n"),
        },
        flags: [MessageFlags.Ephemeral],
    });
}
