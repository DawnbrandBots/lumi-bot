import debug from "debug";
import { ChannelType } from "discord.js";
import type { TGuildCommandInteraction, TGuildComponentInteraction } from "../commands/types.ts";
import type { TLfgPresentationResult } from "../commands/types/lfg.types.ts";
import { mapLfgResultToMessageBase } from "../mappers/lfg.ts";
import { EMessageKind } from "../message.types.ts";
const log = debug("bot:lfg");

export default async function announceLfgResult(arg: {
    readonly interaction: TGuildCommandInteraction | TGuildComponentInteraction;
    readonly channelId: string | null | undefined;
    readonly result: TLfgPresentationResult;
}): Promise<void> {
    // Do not publish an additional message in the LFG channel if the command was run in the LFG channel.
    // The reply to the request itself will not be ephemeral in this case.
    if (!arg.channelId || arg.interaction.channelId === arg.channelId) {
        return;
    }

    try {
        const message = mapLfgResultToMessageBase({
            result: arg.result,
            callerId: arg.interaction.user.id,
            isPublic: true,
        });
        if (message.kind !== EMessageKind.POSITIVE) {
            return;
        }

        const channel = await arg.interaction.guild?.channels.fetch(arg.channelId);
        if (channel?.type !== ChannelType.GuildText) {
            log("Configured LFG channel %s is unavailable or not a guild text channel.", arg.channelId);
            return;
        }
        await channel.send(message);
    } catch (error) {
        log("Failed to publish LFG response", error);
    }
}
