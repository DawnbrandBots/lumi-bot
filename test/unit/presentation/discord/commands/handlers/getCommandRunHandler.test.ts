import defineCommandRoot from "../../../../../../src/composition/presentation/defineCommandRoot.ts";
import type { TCommandRunHandler } from "../../../../../../src/presentation/discord/commands/types.ts";
import { describe, expect, test } from "vitest";
import getCommandRunHandler from "../../../../../../src/composition/presentation/getCommandRunHandler.ts";
import { commandHandlers, findRun, getMockChatInputInteraction, moveRun, rootRun } from "./fixtures.ts";

describe(getCommandRunHandler.name, () => {
    test.each([
        ["root command", { commandName: "search" }, rootRun],
        ["direct subcommand", { commandName: "rooms", subcommand: "find" }, findRun],
        ["grouped subcommand", { commandName: "rooms", subcommand: "move", subcommandGroup: "admin" }, moveRun],
        ["unknown route", { commandName: "rooms", subcommand: "unknown" }, undefined],
    ] as const)("%s", async (_name, interactionOptions, expected) => {
        const interaction = getMockChatInputInteraction(interactionOptions);

        const route = getCommandRunHandler({
            search: defineCommandRoot({
                accessChecks: [],
                commands: commandHandlers.search,
                wrapCommand: (command: TCommandRunHandler) => command,
            }),
            rooms: defineCommandRoot({
                accessChecks: [],
                commands: commandHandlers.rooms,
                wrapCommand: (command: TCommandRunHandler) => command,
            }),
        })(interaction);
        if (!expected) {
            expect(route).toBeUndefined();
            return;
        }
        const dependencies = {} as Parameters<TCommandRunHandler>[0];
        await route?.(dependencies, interaction);
        expect(expected).toHaveBeenCalledExactlyOnceWith(dependencies, interaction);
    });
});
