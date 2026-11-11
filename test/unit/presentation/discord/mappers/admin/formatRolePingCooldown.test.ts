import { expect, test } from "vitest";
import formatRolePingCooldown from "../../../../../../src/presentation/discord/mappers/admin/formatRolePingCooldown.ts";

test.each([
    { minutes: 30, expected: "30 minutes" },
    { minutes: null, expected: "Not configured" },
])("formats cooldown $minutes", (arg) => {
    expect(formatRolePingCooldown(arg.minutes)).toBe(arg.expected);
});
