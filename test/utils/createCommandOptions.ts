import { CommandInteractionOptionResolver, type CommandInteractionOption } from "discord.js";

export default function createCommandOptions(
    options: readonly CommandInteractionOption[],
): CommandInteractionOptionResolver {
    // discord.js creates this resolver from interaction data. The getters used in these tests need no client.
    return Reflect.construct(CommandInteractionOptionResolver, [null, options]) as CommandInteractionOptionResolver;
}
