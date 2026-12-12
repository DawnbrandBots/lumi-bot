import type { TAdminCommandOutcome } from "../../commands/admin/outcome.types.ts";
import type { TGuildCommandInteraction, TOutcomePlanner } from "../../commands/types.ts";
import mapOutcomeToMessage from "../../mappers/admin.ts";

export default function admin(arg: Parameters<TOutcomePlanner<TGuildCommandInteraction, TAdminCommandOutcome>>[0]) {
    return { replies: [mapOutcomeToMessage(arg.outcome)] } as const;
}
