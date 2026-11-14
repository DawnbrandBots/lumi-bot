import { InteractionType } from "discord.js";
import type {
    TAutocompleteHandlerGetter,
    TBuiltCommandAutocompleteHandler,
    TBuiltCommandRunHandlerGetter,
} from "../../presentation/discord/commands/types.ts";
import type { TComponentInteractionHandlerGetter } from "../../presentation/discord/eventHandlers/interactions/component.ts";
import getInteractionHandler from "./handleInteractionCreate/getInteractionHandler.ts";
import interactionFallbacks from "./handleInteractionCreate/interactionFallbacks.ts";
import type { TInteraction } from "./handleInteractionCreate/types.ts";

export default function handleInteractionCreate(arg: {
    readonly getCommandRunHandler: TBuiltCommandRunHandlerGetter;
    readonly getAutocompleteHandler: TAutocompleteHandlerGetter<TBuiltCommandAutocompleteHandler>;
    readonly getComponentInteractionHandler: TComponentInteractionHandlerGetter;
}) {
    return (interaction: TInteraction) => {
        if (interaction.type === InteractionType.ApplicationCommand) {
            return getInteractionHandler(interaction.type)({
                interaction,
                handlerGetter: arg.getCommandRunHandler,
            });
        }
        if (interaction.type === InteractionType.ApplicationCommandAutocomplete) {
            return getInteractionHandler(interaction.type)({
                interaction,
                handlerGetter: arg.getAutocompleteHandler,
            });
        }
        if (interaction.type === InteractionType.MessageComponent) {
            return getInteractionHandler(interaction.type)({
                interaction,
                handlerGetter: arg.getComponentInteractionHandler,
            });
        }
        return interactionFallbacks[interaction.type]?.(interaction);
    };
}
