import { MessageFlags } from "discord.js";
import { describe, expect, test, vi } from "vitest";
import { EAdminResultKind } from "../../../../../src/application/admin/types.ts";
import type { TAdminUseCases } from "../../../../../src/application/admin/useCases.types.ts";
import { COMMANDS } from "../../../../../src/composition/presentation/commands.ts";
import { GUILD_ID, getInteractionFixture } from "./fixtures.ts";

describe("/admin lfg show", () => {
    test("rejects non-guild interactions", async () => {
        const { interaction } = getInteractionFixture({ inGuild: false });
        const getGuildConfig = vi.fn<TAdminUseCases["getGuildConfig"]>();

        const replies = await COMMANDS.admin.lfg.show({ useCases: { admin: { getGuildConfig } } }, interaction);

        expect(replies).toEqual([
            expect.objectContaining({
                flags: MessageFlags.Ephemeral,
                embeds: [expect.objectContaining({ description: "`/admin` is only available in servers." })],
            }),
        ]);
        expect(getGuildConfig).not.toHaveBeenCalled();
    });

    test("handles lfg show", async () => {
        const getGuildConfig = vi.fn<TAdminUseCases["getGuildConfig"]>().mockResolvedValue({
            kind: EAdminResultKind.LFG_GET_CONFIG,
            value: null,
        });
        const { interaction } = getInteractionFixture();

        const replies = await COMMANDS.admin.lfg.show({ useCases: { admin: { getGuildConfig } } }, interaction);

        expect(getGuildConfig).toHaveBeenCalledWith({ guildId: GUILD_ID });
        expect(replies).toEqual([
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
                embeds: [expect.objectContaining({ fields: expect.any(Array) })],
            }),
        ]);
    });
});
