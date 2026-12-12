import { expect, test } from "vitest";
import { EAdminRouteKind } from "../../../../../src/composition/presentation/commandDefinitions/adminRouteKind.ts";
import routeLfgRole from "../../../../../src/composition/presentation/commandDefinitions/routeLfgRole.ts";

const role = { id: "role" };

export const cases = [
    {
        name: "shows help when both options are absent",
        input: { action: null, role: null },
        expected: EAdminRouteKind.HELP,
    },
    {
        name: "adds the selected role",
        input: { action: "add", role: role },
        expected: EAdminRouteKind.ADD,
    },
    {
        name: "removes the selected role",
        input: { action: "remove", role: role },
        expected: EAdminRouteKind.REMOVE,
    },
    {
        name: "reports a missing role on remove",
        input: { action: "remove", role: null },
        expected: EAdminRouteKind.MISSING_VALUE,
    },
    {
        name: "rejects a role without an action",
        input: { action: null, role: role },
        expected: EAdminRouteKind.INVALID_OPTIONS,
    },
    {
        name: "rejects an unknown action",
        input: { action: "invalid", role: role },
        expected: EAdminRouteKind.INVALID_ACTION,
    },
] as const;

test.each(cases)("$name", (entry) => {
    const input = { interaction: { guildId: "guild" }, options: entry.input } as unknown as Parameters<
        typeof routeLfgRole
    >[0];

    const selected = routeLfgRole(input);
    expect(selected).toEqual({ ...input, kind: entry.expected });
    expect(selected.interaction).toBe(input.interaction);
    expect(selected.options).toBe(input.options);
});
