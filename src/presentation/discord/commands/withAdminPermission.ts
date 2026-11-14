import { runWithAdminPermission, type TAdminPermissionInteraction } from "./admin/runWithAdminPermission.ts";
import type { TAdminCommand } from "./admin/types.ts";
import type { TAdminCommandOutcome } from "./admin/outcome.types.ts";

export default function withAdminPermission<Dependencies, Interaction>(
    command: TAdminCommand<Dependencies, Interaction>,
): (arg: Dependencies, interaction: TAdminPermissionInteraction<Interaction>) => Promise<TAdminCommandOutcome> {
    return (arg, interaction) =>
        runWithAdminPermission(interaction, (guildInteraction) => command(arg, guildInteraction));
}
