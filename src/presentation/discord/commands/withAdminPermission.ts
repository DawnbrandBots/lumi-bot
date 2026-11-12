import { runWithAdminPermission, type TAdminPermissionInteraction } from "./admin/runWithAdminPermission.ts";
import type { TAdminCommand } from "./admin/types.ts";
import type { TResponsePlan } from "../responders/responsePlan.ts";

export default function withAdminPermission<Dependencies, Interaction>(
    command: TAdminCommand<Dependencies, Interaction>,
): (arg: Dependencies, interaction: TAdminPermissionInteraction<Interaction>) => Promise<TResponsePlan> {
    return (arg, interaction) =>
        runWithAdminPermission(interaction, (guildInteraction) => command(arg, guildInteraction));
}
