import { EUseCaseResultKind } from "../../../../src/application/useCaseResultKinds.ts";
import { describe, expect, test } from "vitest";
import { GUILD_ARG, LFG_ROLE_PING_COOLDOWN_ARG, useAdminUseCases } from "./shared.ts";

describe("clearLfgRolePingCooldown", () => {
    const admin = useAdminUseCases();

    test("clears role ping cooldown", async () => {
        await admin.useCases.setLfgRolePingCooldown(LFG_ROLE_PING_COOLDOWN_ARG);

        const result = await admin.useCases.clearLfgRolePingCooldown(GUILD_ARG);

        expect(result).toEqual({ kind: EUseCaseResultKind.LFG_ROLE_PING_COOLDOWN_CLEARED });
        expect((await admin.getStoredConfig())?.lfgRolePingCooldownMinutes).toBeNull();
    });
});
