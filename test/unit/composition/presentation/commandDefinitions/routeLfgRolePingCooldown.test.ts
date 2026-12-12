import { expect, test } from "vitest";
import { EAdminRouteKind } from "../../../../../src/composition/presentation/commandDefinitions/adminRouteKind.ts";
import routeLfgRolePingCooldown from "../../../../../src/composition/presentation/commandDefinitions/routeLfgRolePingCooldown.ts";

export const cases = [
    {
        name: "shows help when both options are absent",
        input: { action: null, minutes: null },
        expected: EAdminRouteKind.HELP,
    },
    {
        name: "sets a zero-minute cooldown",
        input: { action: "set", minutes: 0 },
        expected: EAdminRouteKind.SET,
    },
    {
        name: "clears with no minutes argument",
        input: { action: "clear", minutes: null },
        expected: EAdminRouteKind.CLEAR,
    },
    {
        name: "reports missing minutes on set",
        input: { action: "set", minutes: null },
        expected: EAdminRouteKind.MISSING_VALUE,
    },
    {
        name: "rejects minutes on clear",
        input: { action: "clear", minutes: 0 },
        expected: EAdminRouteKind.INVALID_OPTIONS,
    },
    {
        name: "rejects an unknown action",
        input: { action: "invalid", minutes: 45 },
        expected: EAdminRouteKind.INVALID_ACTION,
    },
] as const;

test.each(cases)("$name", (entry) => {
    const input = { interaction: { guildId: "guild" }, options: entry.input } as unknown as Parameters<
        typeof routeLfgRolePingCooldown
    >[0];

    const selected = routeLfgRolePingCooldown(input);
    expect(selected).toEqual({ ...input, kind: entry.expected });
    expect(selected.interaction).toBe(input.interaction);
    expect(selected.options).toBe(input.options);
});
