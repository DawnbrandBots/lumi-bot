import { MessageFlags } from "discord.js";
import { describe, expect, test, vi } from "vitest";
import { EAdminResultKind } from "../../../../../src/application/admin/types.ts";
import type { TAdminUseCases } from "../../../../../src/application/admin/useCases.types.ts";
import { COMMAND_HANDLERS } from "../../../../../src/composition/presentation/commands/handlers.ts";
import withPartialCommandDependencies from "../../../commands/withPartialCommandDependencies.ts";
import { ECommandKind } from "../../../../../src/composition/presentation/commands/kinds.ts";
import { GUILD_ID, getInteractionFixture } from "./fixtures.ts";

const runCommand = withPartialCommandDependencies(COMMAND_HANDLERS[ECommandKind.ADMIN_SHOW]);

describe("/admin lfg show", () => {
    test("rejects non-guild interactions", async () => {
        const { interaction, reply } = getInteractionFixture({ inGuild: false });
        const getGuildConfig = vi.fn<TAdminUseCases["getGuildConfig"]>();

        await runCommand({ useCases: { admin: { getGuildConfig } } }, interaction);

        expect(reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: MessageFlags.Ephemeral,
                embeds: [expect.objectContaining({ description: "`/admin` is only available in servers." })],
            }),
        );
        expect(getGuildConfig).not.toHaveBeenCalled();
    });

    test("handles lfg show", async () => {
        const getGuildConfig = vi.fn<TAdminUseCases["getGuildConfig"]>().mockResolvedValue({
            kind: EAdminResultKind.LFG_GET_CONFIG,
            value: null,
        });
        const { interaction, reply } = getInteractionFixture();

        await runCommand({ useCases: { admin: { getGuildConfig } } }, interaction);

        expect(getGuildConfig).toHaveBeenCalledTimes(2);
        expect(getGuildConfig).toHaveBeenCalledWith({ guildId: GUILD_ID });
        expect(reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
                embeds: [expect.objectContaining({ fields: expect.any(Array) })],
            }),
        );
    });
});
