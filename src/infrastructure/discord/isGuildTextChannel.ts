import { ChannelType, type Client } from "discord.js";
import type { PickDeep, ReadonlyDeep } from "type-fest";

export default async function isGuildTextChannel(
    arg: ReadonlyDeep<{ client: PickDeep<Client, "channels.fetch">; guildId: string; channelId: string }>,
): Promise<boolean> {
    const channel = await arg.client.channels.fetch(arg.channelId);
    return channel?.type === ChannelType.GuildText && channel.guildId === arg.guildId;
}
