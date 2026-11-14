import type { CacheType, ChatInputCommandInteraction, CommandInteraction } from "discord.js";
import type { TBuiltCommandRunHandlerGetter } from "../../commands/types.ts";

export type TCommandInteraction = ChatInputCommandInteraction<CacheType>;
export type THandleCommandInteraction = (interaction: CommandInteraction<CacheType>) => Promise<void>;

export default async function command(arg: {
    interaction: CommandInteraction<CacheType>;
    handlerGetter: TBuiltCommandRunHandlerGetter;
}) {
    if (!arg.interaction.isChatInputCommand()) {
        return;
    }

    const run = arg.handlerGetter(arg.interaction);

    if (!run) {
        // TODO: this should be reported in another PR
        return;
    }

    await run(arg.interaction);
}
