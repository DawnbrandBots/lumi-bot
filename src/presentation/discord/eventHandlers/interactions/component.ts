import type { MessageComponentInteraction } from "discord.js";

export type TComponentInteractionHandlerGetter = (
    interaction: MessageComponentInteraction,
) => (() => Promise<void>) | undefined;
export type THandleComponentInteraction = (interaction: MessageComponentInteraction) => Promise<void>;

export async function handleComponentInteraction(arg: {
    readonly interaction: MessageComponentInteraction;
    readonly getComponentInteractionHandler: TComponentInteractionHandlerGetter;
}): Promise<void> {
    await arg.getComponentInteractionHandler(arg.interaction)?.();
}
