import { MessageFlags, type InteractionReplyOptions } from "discord.js";
import {
    ADMIN_ACTION_OPTION_NAME,
    ADMIN_ACTION_SET,
    ADMIN_ACTION_CLEAR,
    ADMIN_CHANNEL_OPTION_NAME,
    ADMIN_LFG_CHANNEL_SUBCOMMAND_NAME,
} from "../../commands/admin/constants.ts";
import { createNeutralMessage } from "../../message.ts";
import formatChannel from "./formatChannel.ts";

export default function mapAdminLfgChannelHelpToMessage(arg: { readonly channel: string | null | undefined }) {
    return createNeutralMessage<InteractionReplyOptions>({
        embed: {
            description: [
                // TODO: use discordjs formatters?
                "Sets the channel where LFG messages are sent.",
                "By default, LFG messages are only visible to the command user.",
                "",
                "**Valid combinations:**",
                `- \`/admin lfg ${ADMIN_LFG_CHANNEL_SUBCOMMAND_NAME}\`: Show this help and current value.`,
                `- \`/admin lfg ${ADMIN_LFG_CHANNEL_SUBCOMMAND_NAME} ${ADMIN_ACTION_OPTION_NAME}:${ADMIN_ACTION_SET} ${ADMIN_CHANNEL_OPTION_NAME}:#channel\`: Set the public channel.`,
                `- \`/admin lfg ${ADMIN_LFG_CHANNEL_SUBCOMMAND_NAME} ${ADMIN_ACTION_OPTION_NAME}:${ADMIN_ACTION_CLEAR}\`: Clear the public channel.`,
                "",
                `**Current value:** ${formatChannel(arg.channel)}`,
            ].join("\n"),
        },
        flags: [MessageFlags.Ephemeral],
    });
}
