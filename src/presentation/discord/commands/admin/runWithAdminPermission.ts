import type { InteractionReplyOptions } from "discord.js";
import { MessageFlags, PermissionFlagsBits } from "discord.js";
import type { TCommandInteraction, TUncheckedGuildInteraction } from "../interaction.types.ts";

import { createErrorMessage } from "../../message.ts";

export type TAdminPermissionInteraction<Interaction> = TUncheckedGuildInteraction<Interaction> &
    Pick<TCommandInteraction, "memberPermissions" | "reply">;

export async function runWithAdminPermission<Interaction>(
    interaction: TAdminPermissionInteraction<Interaction>,
    run: (interaction: Interaction) => Promise<InteractionReplyOptions>,
): Promise<void> {
    if (!interaction.inGuild()) {
        await interaction.reply(
            createErrorMessage<InteractionReplyOptions>({
                embed: {
                    title: "Admin unavailable",
                    description: "Admin commands are only available in servers.",
                },
                flags: MessageFlags.Ephemeral,
            }),
        );
        return;
    }

    if (!interaction.memberPermissions?.has(PermissionFlagsBits.ManageGuild)) {
        await interaction.reply(
            createErrorMessage<InteractionReplyOptions>({
                embed: {
                    title: "Missing permission",
                    description: "You need the Manage Server permission to use admin commands.",
                },
                flags: MessageFlags.Ephemeral,
            }),
        );
        return;
    }

    await interaction.reply(await run(interaction));
}
