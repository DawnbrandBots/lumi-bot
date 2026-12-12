import { EUseCaseResultKind } from "../../../../src/application/useCaseResultKinds.ts";
import { describe, expect, test } from "vitest";
import { LFG_ROLE_ARG, ROLE_ID, useAdminUseCases } from "./shared.ts";

describe("removeLfgRole", () => {
    const admin = useAdminUseCases();

    test("removes role", async () => {
        await admin.useCases.addLfgRole(LFG_ROLE_ARG);

        const result = await admin.useCases.removeLfgRole(LFG_ROLE_ARG);

        expect(result).toEqual({ kind: EUseCaseResultKind.LFG_ROLE_REMOVED, value: { role: ROLE_ID } });
        expect(await admin.getStoredRoles()).toEqual([]);
    });

    test("rejects removing role that was not added", async () => {
        const result = await admin.useCases.removeLfgRole(LFG_ROLE_ARG);

        expect(result).toEqual({ kind: EUseCaseResultKind.LFG_ROLE_CONFIG_NOT_FOUND, value: { role: ROLE_ID } });
    });
});
