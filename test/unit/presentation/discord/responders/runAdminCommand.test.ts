import { MessageFlags, PermissionFlagsBits } from "discord.js";
import { expect, test, vi } from "vitest";
import { EAdminCommandResultKind } from "../../../../../src/presentation/discord/commands/admin/outcome.types.ts";
import type { TAdminCommand } from "../../../../../src/presentation/discord/commands/admin/types.ts";
import runAdminCommand from "../../../../../src/presentation/discord/responders/runAdminCommand.ts";

export const cases = [
    { name: "outside a guild", input: { inGuild: false, allowed: true }, expected: "Admin unavailable" },
    { name: "without Manage Server", input: { inGuild: true, allowed: false }, expected: "Missing permission" },
] as const;

test.each(cases)("sends one private denial $name", async (entry) => {
    const command = vi.fn<TAdminCommand>().mockResolvedValue({ kind: EAdminCommandResultKind.INVALID_OPTIONS });
    const handler = runAdminCommand(command);
    const reply = vi.fn();
    const interaction = {
        inGuild: () => entry.input.inGuild,
        memberPermissions: {
            has: (permission: bigint) => permission === PermissionFlagsBits.ManageGuild && entry.input.allowed,
        },
        reply,
    } as unknown as Parameters<typeof handler>[1];

    await handler({} as Parameters<typeof handler>[0], interaction);

    expect(command).not.toHaveBeenCalled();
    expect(reply).toHaveBeenCalledOnce();
    expect(reply.mock.calls[0]?.[0]).toMatchObject({
        embeds: [{ title: entry.expected }],
        flags: MessageFlags.Ephemeral,
    });
});
