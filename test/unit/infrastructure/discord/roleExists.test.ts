import { expect, test, vi } from "vitest";
import roleExists from "../../../../src/infrastructure/discord/roleExists.ts";

const GUILD_ID = "guild";
const ROLE_ID = "role";

export const cases = [
    { name: "finds a role in the requested guild", input: { id: ROLE_ID }, expected: true },
    { name: "reports a missing role", input: null, expected: false },
] as const;

test.each(cases)("$name", async (entry) => {
    const fetchRole = vi.fn(() => Promise.resolve(entry.input));
    const fetchGuild = vi.fn(() => Promise.resolve({ roles: { fetch: fetchRole } }));
    const client = { guilds: { fetch: fetchGuild } } as unknown as Parameters<typeof roleExists>[0]["client"];

    await expect(roleExists({ client, guildId: GUILD_ID, roleId: ROLE_ID })).resolves.toBe(entry.expected);
    expect(fetchGuild).toHaveBeenCalledExactlyOnceWith(GUILD_ID);
    expect(fetchRole).toHaveBeenCalledExactlyOnceWith(ROLE_ID);
});
