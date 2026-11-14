import type { EAdminResultKind, TAdminResultOfKind } from "../../../../../../application/admin/types.ts";
import { MessageFlags, type InteractionReplyOptions } from "discord.js";
import { createNeutralMessage } from "../../../../message.ts";
import formatChannel from "../../formatChannel.ts";
import formatRolePingCooldown from "../../formatRolePingCooldown.ts";
import formatRoles from "../../formatRoles.ts";

export default function lfgGetConfig(result: TAdminResultOfKind<EAdminResultKind.LFG_GET_CONFIG>) {
    return createNeutralMessage<InteractionReplyOptions>({
        embed: {
            fields: [
                { name: "Channel", value: formatChannel(result.value?.lfgChannel) },
                {
                    name: "Roles",
                    value: formatRoles(result.value?.lfgRoles.map((lfgRole) => lfgRole.role)),
                },
                {
                    name: "Role ping cooldown",
                    value: formatRolePingCooldown(result.value?.lfgRolePingCooldownMinutes),
                },
            ],
        },
        flags: [MessageFlags.Ephemeral],
    });
}
