import { MessageFlags } from "discord.js";
import { describe, expect, test, vi } from "vitest";
import { EAdminResultKind } from "../../../../../src/application/admin/types.ts";
import type { TAdminUseCases } from "../../../../../src/application/admin/useCases.types.ts";
import { COMMAND_HANDLERS } from "../../../../../src/composition/presentation/commands/handlers.ts";
import withPartialCommandDependencies from "../../../commands/withPartialCommandDependencies.ts";
import { ECommandKind } from "../../../../../src/composition/presentation/commands/kinds.ts";
import { GUILD_ID, getInteractionFixture } from "./fixtures.ts";

const runCommand = withPartialCommandDependencies(COMMAND_HANDLERS[ECommandKind.ADMIN_ROLE]);

const ROLE_ID = "role-1";

describe("/admin lfg role", () => {
    test("handles lfg role", async () => {
        const addLfgRole = vi.fn<TAdminUseCases["addLfgRole"]>().mockResolvedValue({
            kind: EAdminResultKind.LFG_ROLE_ADDED,
            value: { role: ROLE_ID },
        });
        const { interaction, reply } = getInteractionFixture({
            action: "add",
            role: { id: ROLE_ID },
        });

        await runCommand(
            {
                useCases: {
                    admin: {
                        addLfgRole,
                        getGuildConfig: vi
                            .fn<TAdminUseCases["getGuildConfig"]>()
                            .mockResolvedValue({ kind: EAdminResultKind.LFG_GET_CONFIG, value: null }),
                        removeLfgRole: vi.fn(),
                    },
                },
            },
            interaction,
        );

        expect(addLfgRole).toHaveBeenCalledWith({ guildId: GUILD_ID, roleId: ROLE_ID });
        expect(reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                embeds: [
                    expect.objectContaining({
                        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
                        description: expect.stringContaining(ROLE_ID),
                    }),
                ],
            }),
        );
    });
});
