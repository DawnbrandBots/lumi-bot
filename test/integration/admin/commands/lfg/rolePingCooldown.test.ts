import { MessageFlags } from "discord.js";
import { describe, expect, test, vi } from "vitest";
import { EAdminResultKind } from "../../../../../src/application/admin/types.ts";
import type { TAdminUseCases } from "../../../../../src/application/admin/useCases.types.ts";
import { COMMAND_HANDLERS } from "../../../../../src/composition/presentation/commands/handlers.ts";
import withPartialCommandDependencies from "../../../commands/withPartialCommandDependencies.ts";
import { ECommandKind } from "../../../../../src/composition/presentation/commands/kinds.ts";
import { GUILD_ID, getInteractionFixture } from "./fixtures.ts";

const runCommand = withPartialCommandDependencies(COMMAND_HANDLERS[ECommandKind.ADMIN_ROLE_PING_COOLDOWN]);

describe("/admin lfg role-ping-cooldown", () => {
    test("handles lfg role ping cooldown", async () => {
        const setLfgRolePingCooldown = vi.fn<TAdminUseCases["setLfgRolePingCooldown"]>().mockResolvedValue({
            kind: EAdminResultKind.LFG_ROLE_PING_COOLDOWN_SET,
            value: { minutes: 45 },
        });
        const { interaction, reply } = getInteractionFixture({
            action: "set",
            minutes: 45,
        });

        await runCommand(
            {
                useCases: {
                    admin: {
                        clearLfgRolePingCooldown: vi.fn(),
                        getGuildConfig: vi
                            .fn<TAdminUseCases["getGuildConfig"]>()
                            .mockResolvedValue({ kind: EAdminResultKind.LFG_GET_CONFIG, value: null }),
                        setLfgRolePingCooldown,
                    },
                },
            },
            interaction,
        );

        expect(setLfgRolePingCooldown).toHaveBeenCalledWith({ guildId: GUILD_ID, minutes: 45 });
        expect(reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                embeds: [
                    expect.objectContaining({
                        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
                        description: expect.stringContaining("45 minutes"),
                    }),
                ],
            }),
        );
    });
});
