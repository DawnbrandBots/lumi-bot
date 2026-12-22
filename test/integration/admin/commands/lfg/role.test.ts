import { MessageFlags } from "discord.js";
import { describe, expect, test, vi } from "vitest";
import { EAdminResultKind } from "../../../../../src/application/admin/types.ts";
import type { TAdminUseCases } from "../../../../../src/application/admin/useCases.types.ts";
import { COMMANDS } from "../../../../../src/composition/presentation/commands.ts";
import { GUILD_ID, getInteractionFixture } from "./fixtures.ts";

const ROLE_ID = "role-1";

describe("/admin lfg role", () => {
    test("handles lfg role", async () => {
        const addLfgRole = vi.fn<TAdminUseCases["addLfgRole"]>().mockResolvedValue({
            kind: EAdminResultKind.LFG_ROLE_ADDED,
            value: { role: ROLE_ID },
        });
        const { interaction } = getInteractionFixture({
            action: "add",
            role: { id: ROLE_ID },
        });

        const replies = await COMMANDS.admin.lfg.role(
            { useCases: { admin: { addLfgRole, getGuildConfig: vi.fn(), removeLfgRole: vi.fn() } } },
            interaction,
        );

        expect(addLfgRole).toHaveBeenCalledWith({ guildId: GUILD_ID, roleId: ROLE_ID });
        expect(replies).toEqual([
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                embeds: [
                    expect.objectContaining({
                        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
                        description: expect.stringContaining(ROLE_ID),
                    }),
                ],
            }),
        ]);
    });
});
