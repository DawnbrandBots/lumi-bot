import type { TUncheckedGuildInteraction } from "../commands/interaction.types.ts";
import type { TResponsePlan } from "../responders/responsePlan.ts";

export type TRunWithGuildArg<Interaction, Extras = object> = {
    readonly notInGuildPlan: () => TResponsePlan;
    readonly interaction: TUncheckedGuildInteraction<Interaction> & Extras;
    readonly run: (interaction: Interaction & Extras & { readonly guildId: string }) => Promise<TResponsePlan>;
};

export async function runWithGuild<Interaction, Extras>(
    arg: TRunWithGuildArg<Interaction, Extras>,
): Promise<TResponsePlan> {
    if (!arg.interaction.inGuild()) {
        return arg.notInGuildPlan();
    }
    return arg.run(arg.interaction);
}
