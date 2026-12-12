import checkGuildAccess from "../../../../../../src/presentation/discord/commands/checkGuildAccess.ts";
import defineCommandRoot from "../../../../../../src/composition/presentation/defineCommandRoot.ts";
import checkManageGuildPermission from "../../../../../../src/presentation/discord/commands/admin/checkManageGuildPermission.ts";
import { handleCommandInteraction } from "../../../../../../src/presentation/discord/eventHandlers/interactions/command.ts";
import type { ChatInputCommandInteraction } from "discord.js";
import { MessageFlags, PermissionFlagsBits } from "discord.js";
import { expect, test, vi } from "vitest";
import { EAdminCommandResultKind } from "../../../../../../src/presentation/discord/commands/admin/outcome.types.ts";
import type { TAdminCommand } from "../../../../../../src/presentation/discord/commands/admin/types.ts";
import adminResponder from "../../../../../../src/presentation/discord/responders/commands/admin.ts";

export const cases = [
    {
        name: "outside a guild",
        input: { inGuild: false, allowed: true },
        expected: { description: "`/admin` is only available in servers." },
    },
    {
        name: "without Manage Server",
        input: { inGuild: true, allowed: false },
        expected: { title: "Missing permission" },
    },
] as const;

test.each(cases)("sends one private denial $name", async (entry) => {
    const command = vi.fn<TAdminCommand>().mockResolvedValue({ kind: EAdminCommandResultKind.INVALID_OPTIONS });
    const root = defineCommandRoot({
        accessChecks: [checkGuildAccess, checkManageGuildPermission],
        commands: command,
        respond: adminResponder,
    });
    const reply = vi.fn();
    const has = vi.fn((permission: bigint) => permission === PermissionFlagsBits.ManageGuild && entry.input.allowed);
    const interaction = {
        commandName: "admin",
        isChatInputCommand: () => true,
        inGuild: () => entry.input.inGuild,
        memberPermissions: {
            has,
        },
        reply,
    } as unknown as ChatInputCommandInteraction;

    await handleCommandInteraction({
        interaction,
        dependencies: {} as Parameters<typeof command>[0],
        getCommandRunHandler: () => root({ subcommandRoute: [], optionDefinitions: [] }),
    });

    expect(has).toHaveBeenCalledTimes(Number(entry.input.inGuild));
    expect(command).not.toHaveBeenCalled();
    expect(reply).toHaveBeenCalledOnce();
    expect(reply.mock.calls[0]?.[0]).toMatchObject({
        embeds: [entry.expected],
        flags: MessageFlags.Ephemeral,
    });
});
