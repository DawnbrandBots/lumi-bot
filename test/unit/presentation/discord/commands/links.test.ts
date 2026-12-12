import type { ChatInputCommandInteraction } from "discord.js";
import { expect, test, vi } from "vitest";
import { COMMANDS } from "../../../../../src/composition/presentation/commands.ts";
import getCommandRunHandler from "../../../../../src/composition/presentation/getCommandRunHandler.ts";
import type { TCommandDependencies } from "../../../../../src/presentation/discord/commands/types.ts";
import linksMapper from "../../../../../src/presentation/discord/mappers/links.ts";

test("replies with the configured links outcome", async () => {
    const reply = vi.fn();
    const interaction = {
        commandName: "links",
        options: { getSubcommandGroup: () => null, getSubcommand: () => null },
        reply,
    } as unknown as ChatInputCommandInteraction;

    const run = getCommandRunHandler(COMMANDS)(interaction);
    expect(run).toBeTypeOf("function");
    await run?.({} as TCommandDependencies, interaction);
    expect(reply).toHaveBeenCalledExactlyOnceWith(linksMapper());
});
