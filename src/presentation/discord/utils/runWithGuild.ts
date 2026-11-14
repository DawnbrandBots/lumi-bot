import type { TUncheckedGuildInteraction } from "../commands/interaction.types.ts";
import type { TResponsePlan } from "../responders/responsePlan.ts";

export type TRunWithGuildArg<Interaction, Extras = object, Result = TResponsePlan> = {
    readonly notInGuildPlan: () => Result;
    readonly interaction: TUncheckedGuildInteraction<Interaction> & Extras;
    readonly run: (interaction: Interaction & Extras & { readonly guildId: string }) => Promise<Result>;
};

export async function runWithGuild<Interaction, Extras, Result = TResponsePlan>(
    arg: TRunWithGuildArg<Interaction, Extras, Result>,
): Promise<Result> {
    if (!arg.interaction.inGuild()) {
        return arg.notInGuildPlan();
    }
    return arg.run(arg.interaction);
}
