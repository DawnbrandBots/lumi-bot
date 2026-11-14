import { MessageFlags, type InteractionReplyOptions } from "discord.js";
import type { PickDeep } from "type-fest";
import type { TAdminGuildConfig } from "../../../application/admin/types.ts";
import type { TCommandGuild, TCommandOptions } from "../commands/interaction.types.ts";
import type TLfgCommandResult from "../commands/lfg/result.ts";
import mapLfgCommandResultToMessageBase from "../mappers/lfg/mapLfgCommandResultToMessageBase.ts";
import { EMessageKind } from "../message.types.ts";
import type { TResponsePlan } from "./responsePlan.ts";

export type TLfgResponseContext = {
    readonly channelId: string;
    readonly user: { readonly id: string };
};

export type TLfgResponseInteraction = TLfgResponseContext & {
    readonly guild: Pick<TCommandGuild, "channels"> | null;
    readonly options?: Pick<TCommandOptions, "getBoolean">;
    reply(message: InteractionReplyOptions): Promise<unknown>;
};

/** Chooses the interaction reply and any public copy for an LFG result. */
export default function planLfgResponse(arg: {
    readonly guildConfig: PickDeep<TAdminGuildConfig, "lfgChannel"> | null;
    readonly interaction: TLfgResponseContext;
    readonly result: TLfgCommandResult;
    readonly showResponse?: boolean;
}): TResponsePlan {
    const lfgChannelId = arg.guildConfig?.lfgChannel;
    const interactionSentFromLfgChannel = !!lfgChannelId && arg.interaction.channelId === lfgChannelId;
    const replyMessage = mapLfgCommandResultToMessageBase({
        result: arg.result,
        callerId: arg.interaction.user.id,
        isPublic: interactionSentFromLfgChannel,
    });
    const visibility =
        arg.showResponse || (replyMessage.kind === EMessageKind.POSITIVE && interactionSentFromLfgChannel)
            ? "public"
            : "private";
    if (replyMessage.kind === EMessageKind.POSITIVE && lfgChannelId && !interactionSentFromLfgChannel) {
        const publicMessage = mapLfgCommandResultToMessageBase({
            result: arg.result,
            callerId: arg.interaction.user.id,
            isPublic: true,
        });
        return {
            reply: { message: replyMessage, visibility },
            channelPosts: [
                {
                    channelId: lfgChannelId,
                    message: {
                        ...publicMessage,
                        flags:
                            "flags" in publicMessage && publicMessage.flags ? [MessageFlags.IsComponentsV2] : undefined,
                    },
                },
            ],
        };
    }
    return { reply: { message: replyMessage, visibility } };
}
