import executeResponsePlan from "../responsePlans/executeResponsePlan.ts";
import type { APIApplicationCommandOption, InteractionReplyOptions } from "discord.js";
import { MessageFlags } from "discord.js";
import { createNegativeMessage } from "../message.ts";
import parseCommandOptions from "./parseCommandOptions.ts";
import type {
    TCheckedInteraction,
    TCommandAccessCheck,
    TCommandRunHandler,
    TParsedCommandRunHandler,
} from "./types.ts";

export default function runCheckedCommand<
    const Checks extends readonly TCommandAccessCheck[],
    Options extends object,
>(arg: {
    readonly accessChecks: Checks;
    readonly run: TParsedCommandRunHandler<NoInfer<TCheckedInteraction<Checks>>, Options>;
    readonly optionDefinitions: readonly APIApplicationCommandOption[];
}): TCommandRunHandler {
    return async (dependencies, interaction) => {
        for (const check of arg.accessChecks) {
            const access = check(interaction);
            if (!access.allowed) {
                await executeResponsePlan({ interaction, plan: { replies: [access.reply] } });
                return;
            }
        }

        const parsed = parseCommandOptions<Options>({
            definitions: arg.optionDefinitions,
            resolver: interaction.options,
        });
        if (parsed.kind === "INVALID_COMMAND_OPTIONS") {
            await executeResponsePlan({
                interaction,
                plan: {
                    replies: [
                        createNegativeMessage<InteractionReplyOptions>({
                            embed: {
                                title: "Invalid command options",
                                description: parsed.issues
                                    .map((issue) => `- \`${issue.name}\`: ${issue.reason}`)
                                    .join("\n"),
                            },
                            flags: MessageFlags.Ephemeral,
                        }),
                    ],
                },
            });
            return;
        }

        // Every check has validated the same Discord interaction.
        await arg.run(dependencies, {
            interaction: interaction as TCheckedInteraction<Checks>,
            options: parsed.options,
        });
    };
}
