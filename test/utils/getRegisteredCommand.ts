import type { ChatInputCommandInteraction } from "discord.js";
import getBuiltCommandRunHandler from "../../src/composition/presentation/getBuiltCommandRunHandler.ts";

export default function getRegisteredCommand(arg: { readonly route: readonly [string, ...string[]] }) {
    return async (dependencies: unknown, interaction: unknown): Promise<void> => {
        if (typeof interaction !== "object" || interaction === null) throw new Error("Invalid test interaction.");
        const rawOptions =
            "options" in interaction && typeof interaction.options === "object" ? interaction.options : {};
        const routedInteraction = {
            ...interaction,
            commandName: arg.route[0],
            options: {
                ...rawOptions,
                getSubcommandGroup: () => (arg.route.length === 3 ? arg.route[1] : null),
                getSubcommand: () => (arg.route.length > 1 ? arg.route[arg.route.length - 1] : null),
            },
        } as unknown as ChatInputCommandInteraction;
        const handler = getBuiltCommandRunHandler(dependencies)(routedInteraction);
        if (!handler) throw new Error(`Missing handler for ${arg.route.join("/")}.`);
        await handler(routedInteraction);
    };
}
