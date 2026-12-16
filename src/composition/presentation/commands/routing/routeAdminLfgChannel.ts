import { ChannelType } from "discord.js";
import {
    ADMIN_ACTION_SET,
    ADMIN_ACTION_CLEAR,
    ADMIN_ACTION_OPTION_NAME,
    ADMIN_CHANNEL_OPTION_NAME,
} from "../../../../presentation/discord/commands/admin/constants.ts";
import type { TGuildCommandInteraction } from "../../../../presentation/discord/commands/types.ts";

export default function routeAdminLfgChannel(interaction: TGuildCommandInteraction) {
    const action = interaction.options.getString(ADMIN_ACTION_OPTION_NAME, false);
    const channel = interaction.options.getChannel(ADMIN_CHANNEL_OPTION_NAME, false);
    if (channel && channel.type !== ChannelType.GuildText) {
        return { kind: "INVALID_CHANNEL_TYPE" } as const;
    }

    if (action !== null && action !== ADMIN_ACTION_SET && action !== ADMIN_ACTION_CLEAR) {
        return { kind: "INVALID_ACTION" } as const;
    }
    if (action === null && channel === null) {
        return { kind: "CHANNEL_HELP", guildId: interaction.guildId } as const;
    }
    if (action === ADMIN_ACTION_SET && channel !== null) {
        return { kind: "SET_CHANNEL", guildId: interaction.guildId, channelId: channel.id } as const;
    }
    if (action === ADMIN_ACTION_CLEAR && channel === null) {
        return { kind: "CLEAR_CHANNEL", guildId: interaction.guildId } as const;
    }
    if (action === ADMIN_ACTION_SET && channel === null) {
        return { kind: "MISSING_VALUE" } as const;
    }
    return { kind: "INVALID_OPTIONS" } as const;
}
