import { EAdminCommandResultKind, type TAdminCommandOutcome } from "../../../presentation/discord/commands/admin/outcome.types.ts";
import type { TAdminCommand } from "../../../presentation/discord/commands/admin/types.ts";
import type { TUncheckedGuildInteraction } from "../../../presentation/discord/commands/interaction.types.ts";

export default function withAdminGuild<Dependencies, Interaction>(
    command: TAdminCommand<Dependencies, Interaction>,
): (arg: Dependencies, interaction: TUncheckedGuildInteraction<Interaction>) => Promise<TAdminCommandOutcome> {
    return (arg, interaction) =>
        interaction.inGuild()
            ? command(arg, interaction)
            : Promise.resolve({ kind: EAdminCommandResultKind.NOT_IN_GUILD });
}
