import { MessageFlags, type InteractionReplyOptions } from "discord.js";
import type { TUncheckedGuildInteraction } from "../commands/interaction.types.ts";
import { createNegativeMessage } from "../message.ts";
import type { TResponsePlan } from "../responders/responsePlan.ts";

export type TRunWithGuildArg<Interaction, Extras = object> = {
    readonly notInGuildMessageEmbeddescription: string;
    readonly interaction: TUncheckedGuildInteraction<Interaction> & Extras;
    readonly run: (interaction: Interaction & Extras & { readonly guildId: string }) => Promise<TResponsePlan>;
};

export async function runWithGuild<Interaction, Extras>(
    arg: TRunWithGuildArg<Interaction, Extras>,
): Promise<TResponsePlan> {
    if (!arg.interaction.inGuild()) {
        return {
            reply: {
                message: createNegativeMessage<InteractionReplyOptions>({
                    embed: { description: arg.notInGuildMessageEmbeddescription },
                    flags: MessageFlags.Ephemeral,
                }),
                visibility: "private",
            },
        };
    }
    return arg.run(arg.interaction);
}
