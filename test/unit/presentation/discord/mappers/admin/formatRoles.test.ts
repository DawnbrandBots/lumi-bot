import { expect, test } from "vitest";
import { ADMIN_LFG_ROLE_NO_VALUE } from "../../../../../../src/presentation/discord/commands/admin/constants.ts";
import formatRoles from "../../../../../../src/presentation/discord/mappers/admin/formatRoles.ts";

test.each([
    { roles: ["role-1", "role-2"], expected: "<@&role-1>\n<@&role-2>" },
    { roles: [], expected: ADMIN_LFG_ROLE_NO_VALUE },
])("formats roles $roles", (arg) => {
    expect(formatRoles(arg.roles)).toBe(arg.expected);
});
