import defineCommandRoot from "../../../../../../src/composition/presentation/defineCommandRoot.ts";
import type {
    TCommandRunHandler,
    TParsedCommandRunHandler,
} from "../../../../../../src/presentation/discord/commands/types.ts";
import type { ChatInputCommandInteraction } from "discord.js";
import { describe, expect, test, vi } from "vitest";
import getCommandRunHandler from "../../../../../../src/composition/presentation/getCommandRunHandler.ts";
import { findRun, getMockChatInputInteraction, moveRun, rootRun } from "./fixtures.ts";

describe(getCommandRunHandler.name, () => {
    test.each([
        ["root command", { commandName: "help" }, rootRun],
        ["direct subcommand", { commandName: "rooms", subcommand: "find" }, findRun],
        ["grouped subcommand", { commandName: "rooms", subcommand: "move", subcommandGroup: "admin" }, moveRun],
        ["unknown route", { commandName: "rooms", subcommand: "unknown" }, undefined],
    ] as const)("%s", async (_name, interactionOptions, expected) => {
        const interaction = getMockChatInputInteraction(interactionOptions);

        const respond = vi.fn();
        const adapt =
            (command: TCommandRunHandler): TParsedCommandRunHandler<ChatInputCommandInteraction, object> =>
            (dependencies, input) =>
                command(dependencies, input.interaction);
        const route = getCommandRunHandler({
            help: defineCommandRoot({ accessChecks: [], commands: adapt(rootRun), respond }),
            rooms: defineCommandRoot({
                accessChecks: [],
                commands: { find: adapt(findRun), admin: { move: adapt(moveRun) } },
                respond,
            }),
        })(interaction);
        if (!expected) {
            expect(route).toBeUndefined();
            return;
        }
        const dependencies = {} as Parameters<TCommandRunHandler>[0];
        await route?.(dependencies, interaction);
        expect(expected).toHaveBeenCalledExactlyOnceWith(dependencies, interaction);
        expect(respond).toHaveBeenCalledExactlyOnceWith({ dependencies, interaction, outcome: undefined });
    });
});
