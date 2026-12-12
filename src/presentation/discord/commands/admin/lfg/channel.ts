import { EAdminCommandResultKind } from "../outcome.types.ts";
import { ChannelType } from "discord.js";
import {
    ADMIN_ACTION_CLEAR,
    ADMIN_ACTION_OPTION_NAME,
    ADMIN_ACTION_SET,
    ADMIN_CHANNEL_OPTION_NAME,
} from "../constants.ts";
import type { TAdminCommandBase } from "../types.ts";

export const lfgChannel: TAdminCommandBase<
    "useCases.admin.clearLfgChannel" | "useCases.admin.getGuildConfig" | "useCases.admin.setLfgChannel",
    "channel"
> = async function (arg, input) {
    const action = input.options[ADMIN_ACTION_OPTION_NAME];
    const channel = input.options[ADMIN_CHANNEL_OPTION_NAME];

    if (channel && channel.type !== ChannelType.GuildText) {
        return { kind: EAdminCommandResultKind.INVALID_CHANNEL_TYPE };
    }

    if (action !== null && action !== ADMIN_ACTION_SET && action !== ADMIN_ACTION_CLEAR) {
        return { kind: EAdminCommandResultKind.INVALID_ACTION, actions: [ADMIN_ACTION_SET, ADMIN_ACTION_CLEAR] };
    }

    if (action === null && !channel) {
        const configResult = await arg.useCases.admin.getGuildConfig({ guildId: input.interaction.guildId });
        return { kind: EAdminCommandResultKind.CHANNEL_HELP, channel: configResult.value?.lfgChannel };
    }

    if (action === ADMIN_ACTION_SET && channel) {
        return {
            kind: EAdminCommandResultKind.APPLICATION_RESULT,
            result: await arg.useCases.admin.setLfgChannel({
                guildId: input.interaction.guildId,
                channelId: channel.id,
            }),
        };
    }

    if (action === ADMIN_ACTION_CLEAR && !channel) {
        return {
            kind: EAdminCommandResultKind.APPLICATION_RESULT,
            result: await arg.useCases.admin.clearLfgChannel({ guildId: input.interaction.guildId }),
        };
    }

    if (action === ADMIN_ACTION_SET && !channel) {
        return { kind: EAdminCommandResultKind.MISSING_VALUE, value: "channel" };
    }

    return { kind: EAdminCommandResultKind.INVALID_OPTIONS };
};
