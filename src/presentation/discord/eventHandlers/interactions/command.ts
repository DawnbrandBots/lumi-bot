import type { CacheType, CommandInteraction } from "discord.js";
import type { TBuiltCommandRunHandlerGetter } from "../../commands/types.ts";
export type THandleCommandInteraction = (interaction: CommandInteraction<CacheType>) => Promise<void>;

export async function handleCommandInteraction(arg: {
    interaction: CommandInteraction<CacheType>;
    getCommandRunHandler: TBuiltCommandRunHandlerGetter;
}) {
    if (!arg.interaction.isChatInputCommand()) {
        return;
    }

    const run = arg.getCommandRunHandler(arg.interaction);

    if (!run) {
        // TODO: this should be reported in another PR
        return;
    }

    const [reply, ...followUps] = await run(arg.interaction);
    await arg.interaction.reply(reply);
    for (const followUp of followUps) {
        await arg.interaction.followUp(followUp);
    }
}
