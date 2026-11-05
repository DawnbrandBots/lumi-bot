import { MessageFlags, type InteractionReplyOptions } from "discord.js";
import type { TUncheckedGuildInteraction } from "../commands/interaction.types.ts";
import { createNegativeMessage } from "../message.ts";

export type TRunWithGuildArg<Interaction, Extras = object> = {
    readonly notInGuildMessageEmbeddescription: string;
    readonly interaction: TUncheckedGuildInteraction<Interaction> &
        Extras & { reply(message: InteractionReplyOptions): Promise<unknown> };
    readonly run: (interaction: Interaction & Extras & { readonly guildId: string }) => Promise<void>;
};

export async function runWithGuild<Interaction, Extras>({
    notInGuildMessageEmbeddescription: description,
    interaction,
    run,
}: TRunWithGuildArg<Interaction, Extras>): Promise<void> {
    if (!interaction.inGuild()) {
        await interaction.reply(
            createNegativeMessage<InteractionReplyOptions>({
                embed: { description },
                flags: MessageFlags.Ephemeral,
            }),
        );
        return;
    }

    await run(interaction);
}
