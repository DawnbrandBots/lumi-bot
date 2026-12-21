import { expect, test } from "vitest";
import { EAdminResultKind } from "../../../../../../src/application/admin/types.ts";
import { EAdminCommandResultKind } from "../../../../../../src/presentation/discord/commands/admin/result.types.ts";
import { HANDLERS } from "../../../../../../src/presentation/discord/mappers/admin.ts";
import { CHANNEL_ID, ROLE_ID } from "./fixtures.ts";

export const cases = [
    {
        name: EAdminResultKind.LFG_CHANNEL_SET,
        input: {
            kind: EAdminCommandResultKind.APPLICATION_RESULT,
            result: {
                kind: EAdminResultKind.LFG_CHANNEL_SET,
                value: { channel: CHANNEL_ID },
            },
        },
    },
    {
        name: EAdminResultKind.LFG_CHANNEL_CLEARED,
        input: {
            kind: EAdminCommandResultKind.APPLICATION_RESULT,
            result: {
                kind: EAdminResultKind.LFG_CHANNEL_CLEARED,
            },
        },
    },
    {
        name: EAdminResultKind.LFG_GET_CONFIG,
        input: {
            kind: EAdminCommandResultKind.APPLICATION_RESULT,
            result: {
                kind: EAdminResultKind.LFG_GET_CONFIG,
                value: {
                    lfgChannel: CHANNEL_ID,
                    lfgRolePingCooldownMinutes: 45,
                    lfgRoles: [{ role: ROLE_ID, lastPingedAt: null }],
                },
            },
        },
    },
    {
        name: "LFG_GET_CONFIG with no config",
        input: {
            kind: EAdminCommandResultKind.APPLICATION_RESULT,
            result: { kind: EAdminResultKind.LFG_GET_CONFIG, value: null },
        },
    },
    {
        name: EAdminResultKind.LFG_ROLE_PING_COOLDOWN_SET,
        input: {
            kind: EAdminCommandResultKind.APPLICATION_RESULT,
            result: {
                kind: EAdminResultKind.LFG_ROLE_PING_COOLDOWN_SET,
                value: { minutes: 45 },
            },
        },
    },
    {
        name: EAdminResultKind.LFG_ROLE_ADDED,
        input: {
            kind: EAdminCommandResultKind.APPLICATION_RESULT,
            result: {
                kind: EAdminResultKind.LFG_ROLE_ADDED,
                value: { role: ROLE_ID },
            },
        },
    },
    {
        name: EAdminResultKind.LFG_ROLE_REMOVED,
        input: {
            kind: EAdminCommandResultKind.APPLICATION_RESULT,
            result: {
                kind: EAdminResultKind.LFG_ROLE_REMOVED,
                value: { role: ROLE_ID },
            },
        },
    },
    {
        name: EAdminResultKind.LFG_ROLE_PING_COOLDOWN_CLEARED,
        input: {
            kind: EAdminCommandResultKind.APPLICATION_RESULT,
            result: { kind: EAdminResultKind.LFG_ROLE_PING_COOLDOWN_CLEARED },
        },
    },
    {
        name: EAdminResultKind.LFG_ROLE_ALREADY_EXISTS,
        input: {
            kind: EAdminCommandResultKind.APPLICATION_RESULT,
            result: { kind: EAdminResultKind.LFG_ROLE_ALREADY_EXISTS, value: { role: ROLE_ID } },
        },
    },
    {
        name: EAdminResultKind.LFG_ROLE_NOT_FOUND,
        input: {
            kind: EAdminCommandResultKind.APPLICATION_RESULT,
            result: { kind: EAdminResultKind.LFG_ROLE_NOT_FOUND, value: { role: ROLE_ID } },
        },
    },
    {
        name: EAdminResultKind.LFG_ROLE_LIMIT_REACHED,
        input: {
            kind: EAdminCommandResultKind.APPLICATION_RESULT,
            result: { kind: EAdminResultKind.LFG_ROLE_LIMIT_REACHED },
        },
    },
    {
        name: EAdminResultKind.LFG_ROLE_CANNOT_BE_EVERYONE,
        input: {
            kind: EAdminCommandResultKind.APPLICATION_RESULT,
            result: { kind: EAdminResultKind.LFG_ROLE_CANNOT_BE_EVERYONE },
        },
    },
] as const;
test.each(cases)("$name", ({ input }) => {
    expect(HANDLERS[EAdminCommandResultKind.APPLICATION_RESULT](input)).toMatchSnapshot();
});
