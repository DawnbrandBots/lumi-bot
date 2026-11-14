import type { MessageComponentInteraction } from "discord.js";
import type { PickDeep } from "type-fest";
import type { TApplicationUseCases } from "../../application/useCases.types.ts";
import { LFG_JOIN_BUTTON_ID_PREFIX } from "../../presentation/discord/commands/lfg/constants.ts";
import type { TComponentInteractionHandlerGetter } from "../../presentation/discord/eventHandlers/interactions/component.ts";
import joinLfgRoom from "./getComponentInteractionHandler/joinLfgRoom.ts";

export default function getComponentInteractionHandler(
    useCases: PickDeep<TApplicationUseCases, "lfg.movePlayerToRoomById" | "admin.getGuildConfig">,
): TComponentInteractionHandlerGetter {
    return (interaction: MessageComponentInteraction) => {
        if (
            !interaction.isButton() ||
            !interaction.customId.startsWith(LFG_JOIN_BUTTON_ID_PREFIX) ||
            !interaction.inGuild()
        ) {
            return undefined;
        }
        const roomId = interaction.customId.slice(LFG_JOIN_BUTTON_ID_PREFIX.length);
        return () => joinLfgRoom({ interaction, roomId, useCases });
    };
}
