import { MessageFlags } from "discord.js";
import { describe, expect, test, vi } from "vitest";
import { EAdminResultKind } from "../../../../../src/application/admin/types.ts";
import type { TAdminUseCases } from "../../../../../src/application/admin/useCases.types.ts";
import { COMMANDS } from "../../../../../src/composition/presentation/commands.ts";
import { GUILD_ID, getInteractionFixture } from "./fixtures.ts";

describe("/admin lfg role-ping-cooldown", () => {
    test("handles lfg role ping cooldown", async () => {
        const setLfgRolePingCooldown = vi.fn<TAdminUseCases["setLfgRolePingCooldown"]>().mockResolvedValue({
            kind: EAdminResultKind.LFG_ROLE_PING_COOLDOWN_SET,
            value: { minutes: 45 },
        });
        const { interaction } = getInteractionFixture({
            action: "set",
            minutes: 45,
        });

        const replies = await COMMANDS.admin.lfg["role-ping-cooldown"](
            {
                useCases: {
                    admin: { clearLfgRolePingCooldown: vi.fn(), getGuildConfig: vi.fn(), setLfgRolePingCooldown },
                },
            },
            interaction,
        );

        expect(setLfgRolePingCooldown).toHaveBeenCalledWith({ guildId: GUILD_ID, minutes: 45 });
        expect(replies).toEqual([
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                embeds: [
                    expect.objectContaining({
                        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
                        description: expect.stringContaining("45 minutes"),
                    }),
                ],
            }),
        ]);
    });
});
