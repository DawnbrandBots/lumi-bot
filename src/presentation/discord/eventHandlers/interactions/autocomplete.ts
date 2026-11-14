import type { AutocompleteInteraction, CacheType } from "discord.js";
import type { TAutocompleteHandlerGetter, TBuiltCommandAutocompleteHandler } from "../../commands/types.ts";

export type TAutocompleteInteraction = AutocompleteInteraction<CacheType>;
export type THandleAutocompleteInteraction = (interaction: TAutocompleteInteraction) => Promise<void>;

export default async function autocomplete(arg: {
    interaction: TAutocompleteInteraction;
    handlerGetter: TAutocompleteHandlerGetter<TBuiltCommandAutocompleteHandler>;
}) {
    const autocomplete = arg.handlerGetter(arg.interaction);
    const choices = await autocomplete?.(arg.interaction);

    // TODO: this condition should be handled in a separate location
    if (!choices) {
        // TODO: this should be reported in another PR
        await arg.interaction.respond([]);
        return;
    }

    await arg.interaction.respond(choices);
}
