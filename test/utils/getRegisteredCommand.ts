import type { ChatInputCommandInteraction } from "discord.js";
import { COMMANDS } from "../../src/composition/presentation/commands.ts";
import getCommandRunHandler from "../../src/composition/presentation/getCommandRunHandler.ts";
import { allCommandRegistrationData } from "../../src/presentation/discord/commandRegistrationData.ts";

const getHandler = getCommandRunHandler({ commands: COMMANDS, registrationData: allCommandRegistrationData });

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
        const handler = getHandler(routedInteraction);
        if (!handler) throw new Error(`Missing handler for ${arg.route.join("/")}.`);
        await Reflect.apply(handler, undefined, [dependencies, routedInteraction]);
    };
}
