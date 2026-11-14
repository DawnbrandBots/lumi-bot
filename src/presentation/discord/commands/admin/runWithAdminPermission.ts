import { PermissionFlagsBits } from "discord.js";
import type { TCommandInteraction, TUncheckedGuildInteraction } from "../interaction.types.ts";
import { EAdminCommandResultKind, type TAdminCommandOutcome } from "./outcome.types.ts";

export type TAdminPermissionInteraction<Interaction> = TUncheckedGuildInteraction<Interaction> &
    Pick<TCommandInteraction, "memberPermissions">;

export async function runWithAdminPermission<Interaction>(
    interaction: TAdminPermissionInteraction<Interaction>,
    run: (interaction: Interaction) => Promise<TAdminCommandOutcome>,
): Promise<TAdminCommandOutcome> {
    if (!interaction.inGuild()) {
        return { kind: EAdminCommandResultKind.NOT_IN_GUILD };
    }

    if (!interaction.memberPermissions?.has(PermissionFlagsBits.ManageGuild)) {
        return { kind: EAdminCommandResultKind.MISSING_PERMISSION };
    }

    return run(interaction);
}
