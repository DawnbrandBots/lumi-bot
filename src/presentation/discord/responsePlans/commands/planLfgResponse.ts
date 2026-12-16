import type { TAdminGuildConfig } from "../../../../application/admin/types.ts";
import { SHOW_RESPONSE_OPTION_NAME } from "../../commands/constants.ts";
import type { TGuildCommandInteraction } from "../../commands/types.ts";
import type { TLfgPresentationResult } from "../../commands/types/lfg.types.ts";
import { mapLfgResultToMessageBase } from "../../mappers/lfg.ts";
import { EMessageKind } from "../../message.types.ts";
import type { TResponsePlan } from "../types.ts";
import { MessageFlags } from "discord.js";

export default function planLfgResponse(arg: {
    readonly interaction: TGuildCommandInteraction;
    readonly outcome: TLfgPresentationResult;
    readonly context: TAdminGuildConfig | null;
}): TResponsePlan {
    const { context: guildConfig, outcome: result } = arg;
    const { interaction } = arg;
    const lfgChannelExists = !!guildConfig?.lfgChannel;
    const interactionSentFromLfgChannel = lfgChannelExists && interaction.channelId === guildConfig.lfgChannel;

    const maybePublicMessageBase = mapLfgResultToMessageBase({
        result,
        callerId: interaction.user.id,
        isPublic: interactionSentFromLfgChannel,
    });

    const showResponse = interaction.options.getBoolean(SHOW_RESPONSE_OPTION_NAME, false) === true;
    const ephemeral =
        !showResponse && (maybePublicMessageBase.kind !== EMessageKind.POSITIVE || !interactionSentFromLfgChannel);
    const replies = [
        ephemeral ? { ...maybePublicMessageBase, flags: [MessageFlags.Ephemeral] } : maybePublicMessageBase,
    ] satisfies TResponsePlan["replies"];

    if (maybePublicMessageBase.kind === EMessageKind.POSITIVE && lfgChannelExists && !interactionSentFromLfgChannel) {
        const publicMessageBase = mapLfgResultToMessageBase({
            result,
            callerId: interaction.user.id,
            isPublic: true,
        });
        return { replies, channelPosts: [{ channelId: guildConfig.lfgChannel, message: publicMessageBase }] };
    }
    return { replies };
}
