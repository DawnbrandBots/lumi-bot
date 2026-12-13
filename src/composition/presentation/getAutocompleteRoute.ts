import type { AutocompleteInteraction } from "discord.js";
import type { ReadonlyDeep } from "type-fest";
import getCommandRoute, { type TCommandRoute } from "./getCommandRoute.ts";

export type TAutocompleteRoute = readonly [...TCommandRoute, string];

export default function getAutocompleteRoute(
    interaction: Parameters<typeof getCommandRoute>[0] &
        ReadonlyDeep<{ options: Pick<AutocompleteInteraction["options"], "getFocused"> }>,
): TAutocompleteRoute {
    const focusedOption = interaction.options.getFocused(true);
    return [...getCommandRoute(interaction), focusedOption.name];
}
