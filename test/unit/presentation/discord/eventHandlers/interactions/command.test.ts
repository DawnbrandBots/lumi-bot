import { ApplicationCommandOptionType, MessageFlags, type ChatInputCommandInteraction } from "discord.js";
import { expect, test, vi } from "vitest";
import { COMMANDS } from "../../../../../../src/composition/presentation/commands.ts";
import getCommandRunHandler from "../../../../../../src/composition/presentation/getCommandRunHandler.ts";
import { handleCommandInteraction } from "../../../../../../src/presentation/discord/eventHandlers/interactions/command.ts";
import type { TCommandDependencies } from "../../../../../../src/presentation/discord/commands/types.ts";
import createCommandOptions from "../../../../../utils/createCommandOptions.ts";

export const cases = [
    {
        name: "lists all invalid options and skips search",
        input: {
            commandName: "search",
            canManageGuild: true,
            options: [{ name: "show_response", type: ApplicationCommandOptionType.String, value: "yes" }],
        },
        expected: {
            flags: MessageFlags.Ephemeral,
            embeds: [
                {
                    title: "Invalid command options",
                    description: "- `terms`: A required value is missing.\n- `show_response`: Expected Boolean.",
                },
            ],
        },
    },
    {
        name: "denies admin access before parsing invalid options",
        input: {
            commandName: "admin",
            canManageGuild: false,
            options: [
                {
                    name: "lfg",
                    type: ApplicationCommandOptionType.SubcommandGroup,
                    options: [
                        {
                            name: "channel",
                            type: ApplicationCommandOptionType.Subcommand,
                            options: [{ name: "action", type: ApplicationCommandOptionType.Integer, value: 1 }],
                        },
                    ],
                },
            ],
        },
        expected: {
            flags: MessageFlags.Ephemeral,
            embeds: [
                {
                    title: "Missing permission",
                    description: "You need the Manage Server permission to use admin commands.",
                },
            ],
        },
    },
] as const;

test.each(cases)("$name", async (entry) => {
    const reply = vi.fn();
    const resolveSearchInput = vi.fn();
    const getGuildConfig = vi.fn();
    const dependencies = {
        useCases: { search: { resolveSearchInput }, admin: { getGuildConfig } },
    } as unknown as TCommandDependencies;
    const interaction = {
        commandName: entry.input.commandName,
        options: createCommandOptions(entry.input.options),
        isChatInputCommand: () => true,
        inGuild: () => true,
        memberPermissions: { has: () => entry.input.canManageGuild },
        reply,
    } as unknown as ChatInputCommandInteraction;
    await handleCommandInteraction({
        interaction,
        dependencies,
        getCommandRunHandler: getCommandRunHandler(COMMANDS),
    });

    expect(reply).toHaveBeenCalledOnce();
    expect(reply.mock.calls[0]?.[0]).toMatchObject(entry.expected);
    expect(resolveSearchInput).not.toHaveBeenCalled();
    expect(getGuildConfig).not.toHaveBeenCalled();
});
