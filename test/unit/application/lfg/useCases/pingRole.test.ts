import { EUseCaseResultKind } from "../../../../../src/application/useCaseResultKinds.ts";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import pingRole from "../../../../../src/application/lfg/useCases/pingRole.ts";

const NOW = new Date("2026-12-11T12:00:00Z");
const GUILD_ID = "guild";
const ROLE_ID = "role";
const CHANNEL_ID = "channel";
const USER_ID = "user";
const COOLDOWN_UPDATED = {
    kind: EUseCaseResultKind.LFG_ROLE_PING_COOLDOWN_UPDATED,
    value: { channelId: CHANNEL_ID, roleId: ROLE_ID, userId: USER_ID },
} as const;

export const cases = [
    {
        name: "checks channel availability before rejecting everyone",
        input: { roleId: GUILD_ID, channelExists: false, lastPingedAt: null },
        expected: { kind: EUseCaseResultKind.LFG_CHANNEL_NOT_FOUND },
    },
    {
        name: "returns the time the role can next be pinged",
        input: { roleId: ROLE_ID, channelExists: true, lastPingedAt: "2026-12-11T11:31:00Z" },
        expected: {
            kind: EUseCaseResultKind.LFG_ROLE_ON_COOLDOWN,
            value: { roleId: ROLE_ID, nextPingAt: new Date("2026-12-11T12:01:00Z") },
        },
    },
    {
        name: "records a ping when the cooldown expires",
        input: { roleId: ROLE_ID, channelExists: true, lastPingedAt: "2026-12-11T11:30:00Z" },
        expected: COOLDOWN_UPDATED,
    },
] as const;

beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(NOW);
});

afterEach(() => {
    vi.useRealTimers();
});

test.each(cases)("$name", async (entry) => {
    const setLfgRoleLastPingedAt =
        vi.fn<Parameters<typeof pingRole>[0]["repositories"]["admin"]["setLfgRoleLastPingedAt"]>();
    const dependencies: Parameters<typeof pingRole>[0] = {
        repositories: {
            admin: {
                getGuildConfig: () => ({ lfgChannel: CHANNEL_ID, lfgRolePingCooldownMinutes: 30, lfgRoles: [] }),
                getLfgRole: () => ({ role: entry.input.roleId, lastPingedAt: entry.input.lastPingedAt }),
                setLfgRoleLastPingedAt,
            },
        },
        discord: {
            isGuildTextChannel: () => Promise.resolve(entry.input.channelExists),
            roleExists: () => Promise.resolve(true),
        },
    };

    await expect(
        pingRole(dependencies, { guildId: GUILD_ID, roleId: entry.input.roleId, userId: USER_ID }),
    ).resolves.toStrictEqual(entry.expected);
    expect(setLfgRoleLastPingedAt.mock.calls).toStrictEqual(
        entry.expected.kind === EUseCaseResultKind.LFG_ROLE_PING_COOLDOWN_UPDATED
            ? [[{ guildId: GUILD_ID, roleId: ROLE_ID, date: NOW }]]
            : [],
    );
});
