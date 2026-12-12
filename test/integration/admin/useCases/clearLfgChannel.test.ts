import { EUseCaseResultKind } from "../../../../src/application/useCaseResultKinds.ts";
import { describe, expect, test } from "vitest";
import { GUILD_ARG, LFG_CHANNEL_ARG, useAdminUseCases } from "./shared.ts";

describe("clearLfgChannel", () => {
    const admin = useAdminUseCases();

    test("clears channel", async () => {
        await admin.useCases.setLfgChannel(LFG_CHANNEL_ARG);

        const result = await admin.useCases.clearLfgChannel(GUILD_ARG);

        expect(result).toEqual({ kind: EUseCaseResultKind.LFG_CHANNEL_CLEARED });
        expect((await admin.getStoredConfig())?.lfgChannel).toBeNull();
    });
});
