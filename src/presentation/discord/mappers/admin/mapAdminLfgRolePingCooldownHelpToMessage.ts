import { MessageFlags, type InteractionReplyOptions } from "discord.js";
import {
    ADMIN_COMMAND_NAME,
    ADMIN_LFG_ROLE_PING_COOLDOWN_SUBCOMMAND_NAME,
    ADMIN_ACTION_OPTION_NAME,
    ADMIN_ACTION_SET,
    ADMIN_ACTION_CLEAR,
    ADMIN_MINUTES_OPTION_NAME,
} from "../../commands/admin/constants.ts";
import { LFG_COMMAND_NAME } from "../../commands/lfg/constants.ts";
import { createNeutralMessage } from "../../message.ts";
import formatRolePingCooldown from "./formatRolePingCooldown.ts";

export default function mapAdminLfgRolePingCooldownHelpToMessage(arg: { readonly minutes: number | null | undefined }) {
    return createNeutralMessage<InteractionReplyOptions>({
        embed: {
            description: [
                "Sets the time between pings for each LFG pingable role.",
                "",
                "**Valid combinations:**",
                `- \`/${ADMIN_COMMAND_NAME} ${LFG_COMMAND_NAME} ${ADMIN_LFG_ROLE_PING_COOLDOWN_SUBCOMMAND_NAME}\`: Show this help and current value.`,
                `- \`/${ADMIN_COMMAND_NAME} ${LFG_COMMAND_NAME} ${ADMIN_LFG_ROLE_PING_COOLDOWN_SUBCOMMAND_NAME} ${ADMIN_ACTION_OPTION_NAME}:${ADMIN_ACTION_SET} ${ADMIN_MINUTES_OPTION_NAME}:30\`: Set the cooldown.`,
                `- \`/${ADMIN_COMMAND_NAME} ${LFG_COMMAND_NAME} ${ADMIN_LFG_ROLE_PING_COOLDOWN_SUBCOMMAND_NAME} ${ADMIN_ACTION_OPTION_NAME}:${ADMIN_ACTION_CLEAR}\`: Clear the cooldown value.`,
                "",
                `**Current value:** ${formatRolePingCooldown(arg.minutes)}`,
            ].join("\n"),
        },
        flags: [MessageFlags.Ephemeral],
    });
}
