import type { CacheType, ChatInputCommandInteraction, CommandInteraction } from "discord.js";
import executeResponsePlan from "../../responsePlans/executeResponsePlan.ts";
import type { TResponsePlan } from "../../responsePlans/types.ts";

export type TCommandInteraction = ChatInputCommandInteraction<CacheType>;
export type TPlanCommand = (interaction: TCommandInteraction) => Promise<TResponsePlan | undefined>;
export type THandleCommandInteraction = (interaction: CommandInteraction<CacheType>) => Promise<void>;

export async function handleCommandInteraction(arg: {
    interaction: CommandInteraction<CacheType>;
    planCommand: TPlanCommand;
}) {
    if (!arg.interaction.isChatInputCommand()) {
        return;
    }

    const plan = await arg.planCommand(arg.interaction);

    if (!plan) {
        // TODO: this should be reported in another PR
        return;
    }

    await executeResponsePlan({ interaction: arg.interaction, plan });
}
