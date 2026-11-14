import type { ClientEvents, Events } from "discord.js";
import { InteractionType } from "discord.js";
import type {
    TAutocompleteHandlerGetter,
    TBuiltCommandAutocompleteHandler,
    TBuiltCommandRunHandlerGetter,
} from "../../presentation/discord/commands/types.ts";
import { handleAutocompleteInteraction } from "../../presentation/discord/eventHandlers/interactions/autocomplete.ts";
import { handleCommandInteraction } from "../../presentation/discord/eventHandlers/interactions/command.ts";
import {
    handleComponentInteraction,
    type TComponentInteractionHandlerGetter,
} from "../../presentation/discord/eventHandlers/interactions/component.ts";
import { createErrorMessage } from "../../presentation/discord/message.ts";

type TInteraction = ClientEvents[Events.InteractionCreate][0];

export default function handleInteractionCreate(arg: {
    readonly getCommandRunHandler: TBuiltCommandRunHandlerGetter;
    readonly getAutocompleteHandler: TAutocompleteHandlerGetter<TBuiltCommandAutocompleteHandler>;
    readonly getComponentInteractionHandler: TComponentInteractionHandlerGetter;
}) {
    const HANDLERS: {
        [K in TInteraction["type"]]?: (interaction: TInteraction & { type: K }) => unknown;
    } = {
        [InteractionType.ApplicationCommand]: (interaction) =>
            handleCommandInteraction({ getCommandRunHandler: arg.getCommandRunHandler, interaction }),
        [InteractionType.ApplicationCommandAutocomplete]: (interaction) =>
            handleAutocompleteInteraction({ getAutocompleteHandler: arg.getAutocompleteHandler, interaction }),
        [InteractionType.MessageComponent]: (interaction) =>
            handleComponentInteraction({
                interaction,
                getComponentInteractionHandler: arg.getComponentInteractionHandler,
            }),
    };
    const FALLBACKS: {
        [K in TInteraction["type"]]?: (interaction: TInteraction & { type: K }) => unknown;
    } = {
        [InteractionType.ApplicationCommand]: (interaction) =>
            interaction.reply(createErrorMessage({ embed: { description: "Command handler not found" } })),
        [InteractionType.ApplicationCommandAutocomplete]: (interaction) => interaction.respond([]),
    };
    return <K extends TInteraction["type"]>(interaction: TInteraction & { type: K }) =>
        (HANDLERS[interaction.type] ?? FALLBACKS[interaction.type])?.(interaction);
}
