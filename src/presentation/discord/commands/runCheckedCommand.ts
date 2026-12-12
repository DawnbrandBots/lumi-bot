import type { TCheckedInteraction, TCommandAccessCheck, TCommandRunHandler } from "./types.ts";

export default function runCheckedCommand<const Checks extends readonly TCommandAccessCheck[]>(arg: {
    readonly accessChecks: Checks;
    readonly run: TCommandRunHandler<NoInfer<TCheckedInteraction<Checks>>>;
}): TCommandRunHandler {
    return async (dependencies, interaction) => {
        for (const check of arg.accessChecks) {
            const access = check(interaction);
            if (!access.allowed) {
                await interaction.reply(access.reply);
                return;
            }
        }

        // Every check has validated the same Discord interaction.
        await arg.run(dependencies, interaction as TCheckedInteraction<Checks>);
    };
}
