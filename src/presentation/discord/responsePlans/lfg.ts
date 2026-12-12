import type { PickDeep } from "type-fest";
import type { TAdminGuildConfig } from "../../../application/admin/types.ts";
import type { TGuildCommandInteraction, TGuildComponentInteraction } from "../commands/types.ts";
import type { TLfgPresentationResult } from "../commands/types/lfg.types.ts";
import { mapLfgResultToMessageBase } from "../mappers/lfg.ts";
import { EMessageKind } from "../message.types.ts";
import type { TResponsePlan } from "./types.ts";
import withVisibility from "./withVisibility.ts";

export default function lfg(arg: {
    readonly guildConfig: PickDeep<TAdminGuildConfig, "lfgChannel"> | null;
    readonly interaction: TGuildCommandInteraction | TGuildComponentInteraction;
    readonly result: TLfgPresentationResult;
    readonly showResponse: boolean;
}): TResponsePlan {
    const { guildConfig, interaction, result } = arg;
    const lfgChannelExists = !!guildConfig?.lfgChannel;
    const interactionSentFromLfgChannel = lfgChannelExists && interaction.channelId === guildConfig.lfgChannel;

    const maybePublicMessageBase = mapLfgResultToMessageBase({
        result,
        callerId: interaction.user.id,
        isPublic: interactionSentFromLfgChannel,
    });

    const replies = [
        withVisibility({
            message: maybePublicMessageBase,
            ephemeral:
                !arg.showResponse &&
                (maybePublicMessageBase.kind !== EMessageKind.POSITIVE || !interactionSentFromLfgChannel),
        }),
    ] as const;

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
