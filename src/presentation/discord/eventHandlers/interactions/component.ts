import type { MessageComponentInteraction } from "discord.js";

export type TComponentInteractionHandlerGetter = (
    interaction: MessageComponentInteraction,
) => (() => Promise<void>) | undefined;
export type THandleComponentInteraction = (interaction: MessageComponentInteraction) => Promise<void>;

export default async function component(arg: {
    readonly interaction: MessageComponentInteraction;
    readonly handlerGetter: TComponentInteractionHandlerGetter;
}): Promise<void> {
    await arg.handlerGetter(arg.interaction)?.();
}
