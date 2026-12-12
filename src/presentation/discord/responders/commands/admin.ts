import type { TAdminCommandOutcome } from "../../commands/admin/outcome.types.ts";
import type { TGuildCommandInteraction, TOutcomeResponder } from "../../commands/types.ts";
import mapOutcomeToMessage from "../../mappers/admin.ts";

export default async function admin(
    arg: Parameters<TOutcomeResponder<TGuildCommandInteraction, TAdminCommandOutcome>>[0],
): Promise<void> {
    await arg.interaction.reply(mapOutcomeToMessage(arg.outcome));
}
