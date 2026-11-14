import type { EAdminResultKind, TAdminResultOfKind } from "../../../../../../application/admin/types.ts";
import { MessageFlags, type InteractionReplyOptions } from "discord.js";
import { createPositiveMessage } from "../../../../message.ts";
import formatRolePingCooldown from "../../formatRolePingCooldown.ts";

export default function lfgRolePingCooldownSet(
    result: TAdminResultOfKind<EAdminResultKind.LFG_ROLE_PING_COOLDOWN_SET>,
) {
    return createPositiveMessage<InteractionReplyOptions>({
        embed: {
            description: `LFG pingable roles can be pinged every ${formatRolePingCooldown(result.value.minutes)}.`,
        },
        flags: [MessageFlags.Ephemeral],
    });
}
