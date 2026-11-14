import type { ClientEvents, Events } from "discord.js";

export type TInteraction = ClientEvents[Events.InteractionCreate][0];

export type TInteractionHandlerMap = {
    [K in TInteraction["type"]]?: (interaction: TInteraction & { type: K }) => unknown;
};
