import { ChannelType } from "discord.js";
import { expect, test, vi } from "vitest";
import isGuildTextChannel from "../../../../src/infrastructure/discord/isGuildTextChannel.ts";

const GUILD_ID = "guild";
const CHANNEL_ID = "channel";

export const cases = [
    {
        name: "accepts a text channel in the requested guild",
        input: { type: ChannelType.GuildText, guildId: GUILD_ID },
        expected: true,
    },
    {
        name: "rejects a text channel in another guild",
        input: { type: ChannelType.GuildText, guildId: "other-guild" },
        expected: false,
    },
    {
        name: "rejects a voice channel",
        input: { type: ChannelType.GuildVoice, guildId: GUILD_ID },
        expected: false,
    },
    {
        name: "reports a missing channel",
        input: null,
        expected: false,
    },
] as const;

test.each(cases)("$name", async (entry) => {
    const fetch = vi.fn(() => Promise.resolve(entry.input));
    const client = { channels: { fetch } } as unknown as Parameters<typeof isGuildTextChannel>[0]["client"];

    await expect(isGuildTextChannel({ client, guildId: GUILD_ID, channelId: CHANNEL_ID })).resolves.toBe(
        entry.expected,
    );
    expect(fetch).toHaveBeenCalledExactlyOnceWith(CHANNEL_ID);
});
