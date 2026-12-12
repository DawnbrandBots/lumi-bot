import { EUseCaseResultKind } from "../../../../../../src/application/useCaseResultKinds.ts";
import { describe, expect, test } from "vitest";
import applicationResult from "../../../../../../src/presentation/discord/mappers/admin/applicationResult.ts";
import { CHANNEL_ID, ROLE_ID } from "./fixtures.ts";

describe(applicationResult.name, () => {
    test.each([
        [
            EUseCaseResultKind.LFG_CHANNEL_SET,
            {
                kind: EUseCaseResultKind.LFG_CHANNEL_SET,
                value: { channel: CHANNEL_ID },
            },
        ],
        [
            EUseCaseResultKind.LFG_CHANNEL_CLEARED,
            {
                kind: EUseCaseResultKind.LFG_CHANNEL_CLEARED,
            },
        ],
        [
            EUseCaseResultKind.LFG_GET_CONFIG,
            {
                kind: EUseCaseResultKind.LFG_GET_CONFIG,
                value: {
                    lfgChannel: CHANNEL_ID,
                    lfgRolePingCooldownMinutes: 45,
                    lfgRoles: [{ role: ROLE_ID, lastPingedAt: null }],
                },
            },
        ],
        [
            EUseCaseResultKind.LFG_ROLE_PING_COOLDOWN_SET,
            {
                kind: EUseCaseResultKind.LFG_ROLE_PING_COOLDOWN_SET,
                value: { minutes: 45 },
            },
        ],
        [
            EUseCaseResultKind.LFG_ROLE_ADDED,
            {
                kind: EUseCaseResultKind.LFG_ROLE_ADDED,
                value: { role: ROLE_ID },
            },
        ],
        [
            EUseCaseResultKind.LFG_ROLE_REMOVED,
            {
                kind: EUseCaseResultKind.LFG_ROLE_REMOVED,
                value: { role: ROLE_ID },
            },
        ],
    ] as const)("%s", (_, result) => {
        expect(applicationResult(result)).toMatchSnapshot();
    });
});
