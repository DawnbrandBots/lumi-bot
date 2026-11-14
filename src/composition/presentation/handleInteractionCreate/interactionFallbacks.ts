import { InteractionType } from "discord.js";
import { createErrorMessage } from "../../../presentation/discord/message.ts";
import type { TInteractionHandlerMap } from "./types.ts";

const interactionFallbacks: TInteractionHandlerMap = {
    [InteractionType.ApplicationCommand]: (interaction) =>
        interaction.reply(createErrorMessage({ embed: { description: "Command handler not found" } })),
    [InteractionType.ApplicationCommandAutocomplete]: (interaction) => interaction.respond([]),
};

export default interactionFallbacks;
