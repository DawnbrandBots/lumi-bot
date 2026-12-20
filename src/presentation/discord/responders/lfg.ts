import { MessageFlags } from "discord.js";
import type { PickDeep } from "type-fest";
import type { TAdminGuildConfig } from "../../../application/admin/types.ts";
import { SHOW_RESPONSE_OPTION_NAME } from "../commands/constants.ts";
import type { TGuildCommandInteraction, TGuildComponentInteraction } from "../commands/types.ts";
import type { TLfgPresentationResult } from "../commands/types/lfg.types.ts";
import { mapLfgResultToMessageBase } from "../mappers/lfg.ts";
import { EMessageKind } from "../message.types.ts";

export function lfgResponder(arg: {
    readonly guildConfig: PickDeep<TAdminGuildConfig, "lfgChannel"> | null;
    readonly interaction: TGuildCommandInteraction | TGuildComponentInteraction;
    readonly result: TLfgPresentationResult;
}) {
    const lfgChannelExists = !!arg.guildConfig?.lfgChannel;
    const interactionSentFromLfgChannel = lfgChannelExists && arg.interaction.channelId === arg.guildConfig.lfgChannel;

    const maybePublicMessageBase = mapLfgResultToMessageBase({
        result: arg.result,
        callerId: arg.interaction.user.id,
        isPublic: interactionSentFromLfgChannel,
    });

    const displayToEveryone =
        "options" in arg.interaction && arg.interaction.options.getBoolean(SHOW_RESPONSE_OPTION_NAME, false) === true;
    const shouldReplyEphemerally =
        !displayToEveryone && (maybePublicMessageBase.kind !== EMessageKind.POSITIVE || !interactionSentFromLfgChannel);
    return shouldReplyEphemerally
        ? { ...maybePublicMessageBase, flags: [MessageFlags.Ephemeral] as const }
        : maybePublicMessageBase;
}
