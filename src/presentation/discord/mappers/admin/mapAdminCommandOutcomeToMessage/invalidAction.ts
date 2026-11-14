import { MessageFlags, type InteractionReplyOptions } from "discord.js";
import type { EAdminCommandResultKind, TAdminCommandOutcome } from "../../../commands/admin/outcome.types.ts";
import { createErrorMessage } from "../../../message.ts";

export default function invalidAction(
    arg: Extract<TAdminCommandOutcome, { kind: EAdminCommandResultKind.INVALID_ACTION }>,
) {
    return createErrorMessage<InteractionReplyOptions>({
        embed: { description: `Action must be ${arg.actions.map((action) => `\`${action}\``).join(" or ")}.` },
        flags: [MessageFlags.Ephemeral],
    });
}
