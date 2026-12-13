import { MessageFlags } from "discord.js";
import { describe, expect, test, vi } from "vitest";
import { EAdminResultKind } from "../../../../../src/application/admin/types.ts";
import type { TAdminUseCases } from "../../../../../src/application/admin/useCases.types.ts";
import { COMMANDS } from "../../../../../src/composition/presentation/commands.ts";
import { GUILD_ID, getInteractionFixture } from "./fixtures.ts";

describe("/admin lfg show", () => {
    test.each([
        { inGuild: false, canManageGuild: true, title: "Admin unavailable" },
        { inGuild: true, canManageGuild: false, title: "Missing permission" },
    ])("rejects interactions with $title", async ({ inGuild, canManageGuild, title }) => {
        const { interaction, reply } = getInteractionFixture({ inGuild, canManageGuild });
        const getGuildConfig = vi.fn<TAdminUseCases["getGuildConfig"]>();

        await COMMANDS.admin.lfg.show({ useCases: { admin: { getGuildConfig } } }, interaction);

        expect(reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: MessageFlags.Ephemeral,
                embeds: [expect.objectContaining({ title })],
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

        await COMMANDS.admin.lfg.show({ useCases: { admin: { getGuildConfig } } }, interaction);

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
