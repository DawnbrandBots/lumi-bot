import type { ChatInputCommandInteraction } from "discord.js";
import type { PickDeep, ReadonlyDeep, TupleOf } from "type-fest";

export type TCommandRoute = Readonly<TupleOf<1 | 2 | 3, string>>;

/**
 * Returns a tuple with 1 to 3 string entries representing
 * the different part of a Discord command's name.
 */
export default function getCommandRoute(
    interaction: ReadonlyDeep<
        PickDeep<
            // Pick used on top of PickDeep due to TypeScrip's union complexity limit
            Pick<ChatInputCommandInteraction, "commandName" | "options">,
            "commandName" | "options.getSubcommand" | "options.getSubcommandGroup"
        >
    >,
): TCommandRoute {
    const subcommandGroup = interaction.options.getSubcommandGroup(false);
    const subcommand = interaction.options.getSubcommand(false);

    if (!subcommandGroup && !subcommand) {
        return [interaction.commandName];
    }
    if (!subcommandGroup && subcommand) {
        return [interaction.commandName, subcommand];
    }
    if (subcommandGroup && subcommand) {
        return [interaction.commandName, subcommandGroup, subcommand];
    }
    throw new Error("Received a subcommand group without a subcommand");
}
