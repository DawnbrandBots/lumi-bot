import type { CacheType, ChatInputCommandInteraction, CommandInteraction } from "discord.js";
import type { TCommandRunHandlerGetter, TCommandDependencies } from "../../commands/types.ts";

export type TCommandInteraction = ChatInputCommandInteraction<CacheType>;
export type THandleCommandInteraction = (interaction: CommandInteraction<CacheType>) => Promise<void>;

export async function handleCommandInteraction(arg: {
    interaction: CommandInteraction<CacheType>;
    getCommandRunHandler: TCommandRunHandlerGetter;
    dependencies: TCommandDependencies;
}) {
    if (!arg.interaction.isChatInputCommand()) {
        return;
    }

    const run = arg.getCommandRunHandler(arg.interaction);

    if (!run) {
        // TODO: this should be reported in another PR
        return;
    }

    await run(arg.dependencies, arg.interaction);
}
