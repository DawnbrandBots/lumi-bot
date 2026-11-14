import { InteractionContextType } from "discord.js";
import type { TUncheckedGuildInteraction } from "../commands/interaction.types.ts";
import type { TResponsePlan } from "../responders/responsePlan.ts";

export type TGuildOnlyRegistrationData = { readonly contexts: readonly [InteractionContextType.Guild] };

export type TRunWithGuildArg<Interaction, Extras = object, Result = TResponsePlan> = {
    readonly registrationData: TGuildOnlyRegistrationData;
    readonly notInGuildPlan: () => Result;
    readonly interaction: TUncheckedGuildInteraction<Interaction> & Extras;
    readonly run: (interaction: Interaction & Extras & { readonly guildId: string }) => Promise<Result>;
};

export async function runWithGuild<Interaction, Extras, Result = TResponsePlan>(
    arg: TRunWithGuildArg<Interaction, Extras, Result>,
): Promise<Result> {
    if (
        arg.registrationData.contexts.length !== 1 ||
        arg.registrationData.contexts[0] !== InteractionContextType.Guild
    ) {
        throw new Error("Guild-only command registration must have only the Guild interaction context.");
    }
    if (!arg.interaction.inGuild()) {
        return arg.notInGuildPlan();
    }
    return arg.run(arg.interaction);
}
