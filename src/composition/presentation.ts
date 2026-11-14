import { Events } from "discord.js";
import type { TApplicationUseCases } from "../application/useCases.types.ts";
import { handleClientReady as clientReadyHandler } from "../presentation/discord/eventHandlers/clientReady.ts";
import type { THandleMessageCreate } from "../presentation/discord/eventHandlers/messageCreate.ts";
import { handleMessageCreate } from "../presentation/discord/eventHandlers/messageCreate.ts";
import getBuiltAutocompleteHandler from "./presentation/getBuiltAutocompleteHandler.ts";
import getBuiltCommandRunHandler from "./presentation/getBuiltCommandRunHandler.ts";
import getComponentInteractionHandler from "./presentation/getComponentInteractionHandler.ts";
import handleInteractionCreate from "./presentation/handleInteractionCreate.ts";

export default function presentation(arg: { readonly useCases: TApplicationUseCases }) {
    const messageCreateHandler: THandleMessageCreate = (interaction) =>
        handleMessageCreate({ interaction, resolveSearchInput: arg.useCases.search.resolveSearchInput });
    const interactionCreateHandler = handleInteractionCreate({
        getCommandRunHandler: getBuiltCommandRunHandler(arg),
        getAutocompleteHandler: getBuiltAutocompleteHandler(arg),
        getComponentInteractionHandler: getComponentInteractionHandler(arg.useCases),
    });

    return {
        [Events.ClientReady]: clientReadyHandler,
        [Events.MessageCreate]: messageCreateHandler,
        [Events.InteractionCreate]: interactionCreateHandler,
    } as const;
}
