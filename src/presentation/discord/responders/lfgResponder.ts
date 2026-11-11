import type { InteractionReplyOptions } from "discord.js";
import { MessageFlags } from "discord.js";
import type { PickDeep } from "type-fest";
import type { TAdminGuildConfig } from "../../../application/admin/types.ts";
import { SHOW_RESPONSE_OPTION_NAME } from "../commands/constants.ts";
import type { TCommandGuild, TCommandOptions } from "../commands/interaction.types.ts";
import type { TLfgPresentationResult } from "../commands/types/lfg.types.ts";
import mapLfgResultToMessageBase from "../mappers/lfg/mapLfgResultToMessageBase.ts";
import { EMessageKind } from "../message.types.ts";
import sendPublicCopy from "./lfgResponder/sendPublicCopy.ts";

export type TLfgResponseInteraction = {
    readonly channelId: string;
    readonly user: { readonly id: string };
    readonly guild: Pick<TCommandGuild, "channels"> | null;
    readonly options?: Pick<TCommandOptions, "getBoolean">;
    reply(message: InteractionReplyOptions): Promise<unknown>;
};

/**
 * Replies to the interaction.
 *
 * If the interaction was sent from the LFG channel, the reply is public.
 * Else, the reply is ephemeral and a public message is sent to the LFG channel if it exists.
 */
export default async function lfgResponder(arg: {
    readonly guildConfig: PickDeep<TAdminGuildConfig, "lfgChannel"> | null;
    readonly interaction: TLfgResponseInteraction;
    readonly result: TLfgPresentationResult;
}): Promise<void> {
    const lfgChannelExists = !!arg.guildConfig?.lfgChannel;
    const interactionSentFromLfgChannel = lfgChannelExists && arg.interaction.channelId === arg.guildConfig.lfgChannel;

    const maybePublicMessageBase = mapLfgResultToMessageBase({
        result: arg.result,
        callerId: arg.interaction.user.id,
        isPublic: interactionSentFromLfgChannel,
    });

    const displayToEveryone =
        "options" in arg.interaction && arg.interaction.options?.getBoolean(SHOW_RESPONSE_OPTION_NAME, false) === true;
    const shouldReplyEphemerally =
        !displayToEveryone && (maybePublicMessageBase.kind !== EMessageKind.POSITIVE || !interactionSentFromLfgChannel);
    const maybePublicMessage = shouldReplyEphemerally
        ? { ...maybePublicMessageBase, flags: [MessageFlags.Ephemeral] as const }
        : maybePublicMessageBase;

    await arg.interaction.reply(maybePublicMessage);
    if (maybePublicMessageBase.kind === EMessageKind.POSITIVE && lfgChannelExists && !interactionSentFromLfgChannel) {
        const publicMessageBase = mapLfgResultToMessageBase({
            result: arg.result,
            callerId: arg.interaction.user.id,
            isPublic: true,
        });
        await sendPublicCopy({
            interaction: arg.interaction,
            channelId: arg.guildConfig.lfgChannel,
            message: publicMessageBase,
        });
    }
}
