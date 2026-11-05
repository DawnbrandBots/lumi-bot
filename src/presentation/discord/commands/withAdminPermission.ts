import { runWithAdminPermission, type TAdminPermissionInteraction } from "./admin/runWithAdminPermission.ts";
import type { TAdminCommand } from "./admin/types.ts";
import type { TCommandRunHandler } from "./types.ts";

export default function withAdminPermission<Dependencies, Interaction>(
    command: TAdminCommand<Dependencies, Interaction>,
): TCommandRunHandler<Dependencies, TAdminPermissionInteraction<Interaction>> {
    return (arg, interaction) =>
        runWithAdminPermission(interaction, (guildInteraction) => command(arg, guildInteraction));
}
