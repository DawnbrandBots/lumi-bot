import { channelMention, heading, unorderedList } from "discord.js";
import type { IRoom } from "../../../../domain/lfg/models/room.types.ts";
import type { LfgStatusGuildConfig } from "./status.types.ts";
import { LFG_NOT_CONFIGURED_DESCRIPTION } from "./status.constants.ts";
import formatList from "./formatStatus/formatList.ts";
import formatLfgRoles from "./formatStatus/formatLfgRoles.ts";

export default function formatStatus(arg: { rooms: readonly IRoom[]; guildConfig?: LfgStatusGuildConfig | null }) {
    const lfgChannel = arg.guildConfig?.lfgChannel
        ? channelMention(arg.guildConfig.lfgChannel)
        : LFG_NOT_CONFIGURED_DESCRIPTION;
    const lfgRoles = formatLfgRoles(arg.guildConfig);
    const lfgRolesListItem = Array.isArray(lfgRoles) ? ["LFG roles:", lfgRoles] : [`LFG roles: ${lfgRoles}`];
    const lfgRolePingCooldown =
        arg.guildConfig?.lfgRolePingCooldownMinutes != null
            ? `${arg.guildConfig.lfgRolePingCooldownMinutes} minutes`
            : LFG_NOT_CONFIGURED_DESCRIPTION;
    return [
        heading("Rooms", 3),
        formatList(arg.rooms),
        heading("Server config", 3),
        unorderedList([
            `LFG channel: ${lfgChannel}`,
            ...lfgRolesListItem,
            `LFG roles ping cooldown: ${lfgRolePingCooldown}`,
        ]),
    ].join("\n");
}
