import { ChannelType } from "discord.js";
import { expect, test, vi } from "vitest";
import composeDiscord from "../../../../src/composition/infrastructure/composeDiscord.ts";

export const cases = [
    {
        name: "binds the client to both application lookups",
        input: { guildId: "guild", channelId: "channel", roleId: "role" },
        expected: { isGuildTextChannel: true, roleExists: true },
    },
] as const;

test.each(cases)("$name", async (entry) => {
    const fetchChannel = vi.fn(() => Promise.resolve({ type: ChannelType.GuildText, guildId: entry.input.guildId }));
    const fetchRole = vi.fn(() => Promise.resolve({ id: entry.input.roleId }));
    const fetchGuild = vi.fn(() => Promise.resolve({ roles: { fetch: fetchRole } }));
    const discord = composeDiscord({
        channels: { fetch: fetchChannel },
        guilds: { fetch: fetchGuild },
    } as unknown as Parameters<typeof composeDiscord>[0]);

    expect({
        isGuildTextChannel: await discord.isGuildTextChannel(entry.input),
        roleExists: await discord.roleExists(entry.input),
    }).toStrictEqual(entry.expected);
    expect(fetchChannel).toHaveBeenCalledExactlyOnceWith(entry.input.channelId);
    expect(fetchGuild).toHaveBeenCalledExactlyOnceWith(entry.input.guildId);
    expect(fetchRole).toHaveBeenCalledExactlyOnceWith(entry.input.roleId);
});
