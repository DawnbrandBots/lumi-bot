import { describe, expect, test } from "vitest";
import { COMMANDS } from "../../../../../../src/composition/presentation/commands.ts";
import getCommandRoute from "../../../../../../src/composition/presentation/getCommandRoute.ts";
import getCommandRunHandler from "../../../../../../src/composition/presentation/getCommandRunHandler.ts";
import type { TCommandRunHandler } from "../../../../../../src/presentation/discord/commands/types.ts";
import { commandHandlers, findRun, getMockChatInputInteraction, moveRun, rootRun } from "./fixtures.ts";

describe(getCommandRunHandler.name, () => {
    test.each([
        ["root command", { commandName: "search" }, rootRun],
        ["direct subcommand", { commandName: "rooms", subcommand: "find" }, findRun],
        ["grouped subcommand", { commandName: "rooms", subcommand: "move", subcommandGroup: "admin" }, moveRun],
        ["unknown route", { commandName: "rooms", subcommand: "unknown" }, undefined],
    ] as const)("%s", (_name, interactionOptions, expected) => {
        const interaction = getMockChatInputInteraction(interactionOptions);

        expect(getCommandRunHandler(commandHandlers)(getCommandRoute(interaction))).toBe(expected);
    });
});

describe("registered command routing", () => {
    test.each([
        ["search", null, null, COMMANDS.search],
        ["help", null, null, COMMANDS.help],
        ["links", null, null, COMMANDS.links],
        ["lfg", "ping-room", null, COMMANDS["lfg"]["ping-room"]],
        ["lfg", "create", null, COMMANDS["lfg"]["create"]],
        ["lfg", "change-code", null, COMMANDS["lfg"]["change-code"]],
        ["lfg", "join", null, COMMANDS["lfg"]["join"]],
        ["lfg", "transfer", null, COMMANDS["lfg"]["transfer"]],
        ["lfg", "kick", null, COMMANDS["lfg"]["kick"]],
        ["lfg", "leave", null, COMMANDS["lfg"]["leave"]],
        ["lfg", "disband", null, COMMANDS["lfg"]["disband"]],
        ["lfg", "status", null, COMMANDS["lfg"]["status"]],
        ["lfg", "help", null, COMMANDS["lfg"]["help"]],
        ["lfg", "ping", null, COMMANDS["lfg"]["ping"]],
        ["lfg-manage", "ping-room", null, COMMANDS["lfg-manage"]["ping-room"]],
        ["lfg-manage", "create", null, COMMANDS["lfg-manage"]["create"]],
        ["lfg-manage", "move", null, COMMANDS["lfg-manage"]["move"]],
        ["lfg-manage", "swap", null, COMMANDS["lfg-manage"]["swap"]],
        ["lfg-manage", "change-code", null, COMMANDS["lfg-manage"]["change-code"]],
        ["lfg-manage", "kick", null, COMMANDS["lfg-manage"]["kick"]],
        ["lfg-manage", "transfer", null, COMMANDS["lfg-manage"]["transfer"]],
        ["lfg-manage", "disband", null, COMMANDS["lfg-manage"]["disband"]],
        ["admin", "channel", "lfg", COMMANDS.admin.lfg["channel"]],
        ["admin", "role", "lfg", COMMANDS.admin.lfg["role"]],
        ["admin", "role-ping-cooldown", "lfg", COMMANDS.admin.lfg["role-ping-cooldown"]],
        ["admin", "show", "lfg", COMMANDS.admin.lfg["show"]],
        ["unknown", null, null, undefined],
        ["lfg", "unknown", null, undefined],
        ["lfg", null, null, undefined],
        ["lfg-manage", "unknown", null, undefined],
        ["admin", "channel", null, undefined],
        ["admin", "channel", "unknown", undefined],
        ["admin", "unknown", "lfg", undefined],
    ] satisfies [string, string | null, string | null, TCommandRunHandler | undefined][])(
        "%s / %s / %s resolves to its registered handler",
        (commandName, subcommand, subcommandGroup, expected) => {
            const interaction = getMockChatInputInteraction({ commandName, subcommand, subcommandGroup });
            expect(getCommandRunHandler(COMMANDS)(getCommandRoute(interaction))).toBe(expected);
        },
    );
});
