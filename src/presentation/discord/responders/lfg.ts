import debug from "debug";
import type { InteractionReplyOptions, TextChannel } from "discord.js";
import { ChannelType, MessageFlags } from "discord.js";
import type { PickDeep } from "type-fest";
import type { TAdminGuildConfig } from "../../../application/admin/types.ts";
import { SHOW_RESPONSE_OPTION_NAME } from "../commands/constants.ts";
import type { TCommandGuild, TCommandOptions } from "../commands/interaction.types.ts";
import type { TLfgPresentationResult } from "../commands/types/lfg.types.ts";
import { mapLfgResultToMessageBase } from "../mappers/lfg.ts";
import { EMessageKind } from "../message.types.ts";

export type TLfgResponseInteraction = {
    readonly channelId: string;
    readonly user: { readonly id: string };
    readonly guild: Pick<TCommandGuild, "channels"> | null;
    readonly options?: Pick<TCommandOptions, "getBoolean">;
    reply(message: InteractionReplyOptions): Promise<unknown>;
};

const log = debug("bot:lfg");

async function sendPublicCopy(
    interaction: TLfgResponseInteraction,
    channelId: string,
    message: Parameters<TextChannel["send"]>[0],
): Promise<void> {
    try {
        const channel = await interaction.guild?.channels.fetch(channelId);
        if (!channel || channel.type !== ChannelType.GuildText) {
            log(`Configured LFG channel ${channelId} is unavailable or not a guild text channel.`);
            return;
        }
        await channel.send(message);
    } catch (error) {
        log("Failed to publish LFG response", error);
    }
}

/**
 * Replies to the interaction.
 *
 * If the interaction was sent from the LFG channel, the reply is public.
 * Else, the reply is ephemeral and a public message is sent to the LFG channel if it exists.
 */
export async function lfgResponder({
    guildConfig,
    interaction,
    result,
}: {
    readonly guildConfig: PickDeep<TAdminGuildConfig, "lfgChannel"> | null;
    readonly interaction: TLfgResponseInteraction;
    readonly result: TLfgPresentationResult;
}): Promise<void> {
    const lfgChannelExists = !!guildConfig?.lfgChannel;
    const interactionSentFromLfgChannel = lfgChannelExists && interaction.channelId === guildConfig.lfgChannel;

    const maybePublicMessageBase = mapLfgResultToMessageBase({
        result,
        callerId: interaction.user.id,
        isPublic: interactionSentFromLfgChannel,
    });

    const displayToEveryone =
        "options" in interaction && interaction.options?.getBoolean(SHOW_RESPONSE_OPTION_NAME, false) === true;
    const shouldReplyEphemerally =
        !displayToEveryone && (maybePublicMessageBase.kind !== EMessageKind.POSITIVE || !interactionSentFromLfgChannel);
    const maybePublicMessage = shouldReplyEphemerally
        ? { ...maybePublicMessageBase, flags: [MessageFlags.Ephemeral] as const }
        : maybePublicMessageBase;

    await interaction.reply(maybePublicMessage);
    if (maybePublicMessageBase.kind === EMessageKind.POSITIVE && lfgChannelExists && !interactionSentFromLfgChannel) {
        const publicMessageBase = mapLfgResultToMessageBase({
            result,
            callerId: interaction.user.id,
            isPublic: true,
        });
        await sendPublicCopy(interaction, guildConfig.lfgChannel, publicMessageBase);
    }
}
