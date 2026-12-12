import { ChannelType } from "discord.js";
import { expect, test } from "vitest";
import { EAdminRouteKind } from "../../../../../src/composition/presentation/commandDefinitions/adminRouteKind.ts";
import routeLfgChannel from "../../../../../src/composition/presentation/commandDefinitions/routeLfgChannel.ts";

const text = { id: "channel", type: ChannelType.GuildText };
const voice = { id: "channel", type: ChannelType.GuildVoice };

export const cases = [
    {
        name: "rejects a voice channel before checking the action",
        input: { action: "invalid", channel: voice },
        expected: EAdminRouteKind.INVALID_CHANNEL_TYPE,
    },
    {
        name: "rejects an unknown action",
        input: { action: "invalid", channel: text },
        expected: EAdminRouteKind.INVALID_ACTION,
    },
    {
        name: "shows help when both options are absent",
        input: { action: null, channel: null },
        expected: EAdminRouteKind.HELP,
    },
    {
        name: "sets a text channel",
        input: { action: "set", channel: text },
        expected: EAdminRouteKind.SET,
    },
    {
        name: "clears with no channel argument",
        input: { action: "clear", channel: null },
        expected: EAdminRouteKind.CLEAR,
    },
    {
        name: "reports a missing channel on set",
        input: { action: "set", channel: null },
        expected: EAdminRouteKind.MISSING_VALUE,
    },
    {
        name: "rejects a channel argument on clear",
        input: { action: "clear", channel: text },
        expected: EAdminRouteKind.INVALID_OPTIONS,
    },
] as const;

test.each(cases)("$name", (entry) => {
    const input = { interaction: { guildId: "guild" }, options: entry.input } as unknown as Parameters<
        typeof routeLfgChannel
    >[0];

    const selected = routeLfgChannel(input);
    expect(selected).toEqual({ ...input, kind: entry.expected });
    expect(selected.interaction).toBe(input.interaction);
    expect(selected.options).toBe(input.options);
});
