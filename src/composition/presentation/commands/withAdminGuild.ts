import {
    EAdminCommandResultKind,
    type TAdminCommandOutcome,
} from "../../../presentation/discord/commands/admin/outcome.types.ts";
import type { TAdminCommand } from "../../../presentation/discord/commands/admin/types.ts";
import type { TUncheckedGuildInteraction } from "../../../presentation/discord/commands/interaction.types.ts";
import { runWithGuild } from "../../../presentation/discord/utils/runWithGuild.ts";
import { adminCommandCommandRegistrationData } from "../../../presentation/discord/commandRegistrationData/admin.ts";

export default function withAdminGuild<Dependencies, Interaction>(
    command: TAdminCommand<Dependencies, Interaction>,
): (arg: Dependencies, interaction: TUncheckedGuildInteraction<Interaction>) => Promise<TAdminCommandOutcome> {
    return (arg, interaction) =>
        runWithGuild<Interaction, object, TAdminCommandOutcome>({
            interaction,
            registrationData: adminCommandCommandRegistrationData,
            notInGuildPlan: () => ({ kind: EAdminCommandResultKind.NOT_IN_GUILD }),
            run: (guildInteraction) => command(arg, guildInteraction),
        });
}
