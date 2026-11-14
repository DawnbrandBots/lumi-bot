import { InteractionType } from "discord.js";
import autocomplete from "../../../presentation/discord/eventHandlers/interactions/autocomplete.ts";
import command from "../../../presentation/discord/eventHandlers/interactions/command.ts";
import component from "../../../presentation/discord/eventHandlers/interactions/component.ts";
import functify from "../../../utils/functify.ts";

const INTERACTION_HANDLERS = {
    [InteractionType.ApplicationCommand]: command,
    [InteractionType.ApplicationCommandAutocomplete]: autocomplete,
    [InteractionType.MessageComponent]: component,
} as const;

const getInteractionHandler = functify(INTERACTION_HANDLERS);

export default getInteractionHandler;
