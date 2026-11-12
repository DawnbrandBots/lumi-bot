import type { InteractionReplyOptions } from "discord.js";
import { MessageFlags, PermissionFlagsBits } from "discord.js";
import type { TCommandInteraction, TUncheckedGuildInteraction } from "../interaction.types.ts";
import type { TResponsePlan } from "../../responders/responsePlan.ts";
import { createErrorMessage } from "../../message.ts";

export type TAdminPermissionInteraction<Interaction> = TUncheckedGuildInteraction<Interaction> &
    Pick<TCommandInteraction, "memberPermissions">;

export async function runWithAdminPermission<Interaction>(
    interaction: TAdminPermissionInteraction<Interaction>,
    run: (interaction: Interaction) => Promise<InteractionReplyOptions>,
): Promise<TResponsePlan> {
    if (!interaction.inGuild()) {
        return {
            reply: {
                message: createErrorMessage<InteractionReplyOptions>({
                    embed: {
                        title: "Admin unavailable",
                        description: "Admin commands are only available in servers.",
                    },
                    flags: MessageFlags.Ephemeral,
                }),
                visibility: "private",
            },
        };
    }

    if (!interaction.memberPermissions?.has(PermissionFlagsBits.ManageGuild)) {
        return {
            reply: {
                message: createErrorMessage<InteractionReplyOptions>({
                    embed: {
                        title: "Missing permission",
                        description: "You need the Manage Server permission to use admin commands.",
                    },
                    flags: MessageFlags.Ephemeral,
                }),
                visibility: "private",
            },
        };
    }

    return { reply: { message: await run(interaction), visibility: "private" } };
}
