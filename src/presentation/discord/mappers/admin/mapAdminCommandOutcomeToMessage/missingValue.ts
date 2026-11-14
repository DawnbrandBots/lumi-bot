import type { EAdminCommandResultKind, TAdminCommandOutcome } from "../../../commands/admin/outcome.types.ts";
import { MessageFlags, type InteractionReplyOptions } from "discord.js";
import { createErrorMessage } from "../../../message.ts";

export default function missingValue(
    arg: Extract<TAdminCommandOutcome, { kind: EAdminCommandResultKind.MISSING_VALUE }>,
) {
    return createErrorMessage<InteractionReplyOptions>({
        embed: { description: `Missing ${arg.value}` },
        flags: [MessageFlags.Ephemeral],
    });
}
