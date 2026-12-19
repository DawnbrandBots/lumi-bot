import { MessageFlags } from "discord.js";
import type { PickDeep } from "type-fest";
import type { TAdminGuildConfig } from "../../../application/admin/types.ts";
import { SHOW_RESPONSE_OPTION_NAME } from "../commands/constants.ts";
import type { TGuildCommandInteraction, TGuildComponentInteraction } from "../commands/types.ts";
import type { TLfgPresentationResult } from "../commands/types/lfg.types.ts";
import { mapLfgResultToMessageBase } from "../mappers/lfg.ts";
import { EMessageKind } from "../message.types.ts";

export async function lfgResponder({
    guildConfig,
    interaction,
    result,
}: {
    readonly guildConfig: PickDeep<TAdminGuildConfig, "lfgChannel"> | null;
    readonly interaction: TGuildCommandInteraction | TGuildComponentInteraction;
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
        "options" in interaction && interaction.options.getBoolean(SHOW_RESPONSE_OPTION_NAME, false) === true;
    const shouldReplyEphemerally =
        !displayToEveryone && (maybePublicMessageBase.kind !== EMessageKind.POSITIVE || !interactionSentFromLfgChannel);
    const maybePublicMessage = shouldReplyEphemerally
        ? { ...maybePublicMessageBase, flags: [MessageFlags.Ephemeral] as const }
        : maybePublicMessageBase;

    await interaction.reply(maybePublicMessage);
}
