import debug from "debug";
import type { APIApplicationCommandOption, ChatInputCommandInteraction } from "discord.js";
import { createNegativeMessage } from "../../../presentation/discord/message.ts";
import parseCommandOptions from "../../../presentation/discord/commands/parseCommandOptions.ts";
import type { TCommandRunHandler } from "../../../presentation/discord/commands/types.ts";
import withVisibility from "../../../presentation/discord/responders/executeResponsePlan/withVisibility.ts";
import replaceOptions from "./withParsedOptions/replaceOptions.ts";

const log = debug("bot:command");

export default function withParsedOptions(arg: {
    readonly registrationData: { readonly options?: readonly APIApplicationCommandOption[] };
    readonly route: readonly string[];
    readonly command: (...args: never[]) => unknown;
}): TCommandRunHandler {
    return async (dependencies, interaction: ChatInputCommandInteraction) => {
        const parsed = parseCommandOptions({
            registrationData: arg.registrationData,
            route: arg.route,
            resolver: interaction.options,
        });
        if (!parsed.ok) {
            log(`Missing required option: ${parsed.missingOption}.`);
            await interaction.reply(
                withVisibility({
                    message: createNegativeMessage({ embed: { description: "A required command option is missing." } }),
                    visibility: "private",
                }),
            );
            return;
        }
        await Reflect.apply(arg.command, undefined, [
            dependencies,
            replaceOptions({ interaction, options: parsed.options }),
        ]);
    };
}
