import { MessageFlags, userMention } from "discord.js";
import { describe, expect, test, vi } from "vitest";
import type { TLfgUseCases } from "../../../../src/application/lfg/useCases.types.ts";
import { ELfgResultKind } from "../../../../src/application/lfg/types.ts";
import { COMMAND_HANDLERS } from "../../../../src/composition/presentation/commands/handlers.ts";
import withPartialCommandDependencies from "../../commands/withPartialCommandDependencies.ts";
import { ECommandKind } from "../../../../src/composition/presentation/commands/kinds.ts";
import {
    GUILD_ID,
    ADMIN_ID,
    PLAYER_ID,
    ROOM_CODE,
    PUBLIC_CHANNEL_ID,
    getInteractionFixture,
    getGuildConfigMock,
} from "./fixtures.ts";

const runCommand = withPartialCommandDependencies(COMMAND_HANDLERS[ECommandKind.LFG_MANAGE_DISBAND]);

describe("/lfg-manage disband", () => {
    test("handles disband", async () => {
        const { interaction, reply } = getInteractionFixture();
        const getGuildConfig = getGuildConfigMock();

        const disbandRoom = vi.fn<TLfgUseCases["disbandRoom"]>().mockResolvedValue({
            kind: ELfgResultKind.ROOM_DISBANDED,
            value: { userId: PLAYER_ID, code: ROOM_CODE },
        });
        await runCommand({ useCases: { admin: { getGuildConfig }, lfg: { disbandRoom } } }, interaction);
        expect(disbandRoom).toHaveBeenCalledWith({ guildId: GUILD_ID, code: ROOM_CODE });
        expect(reply).toHaveBeenCalledWith(
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                embeds: [
                    expect.objectContaining({
                        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
                        description: expect.stringContaining(userMention(ADMIN_ID)),
                    }),
                ],
            }),
        );
    });

    test("does not publish negative results", async () => {
        const getGuildConfig = getGuildConfigMock(PUBLIC_CHANNEL_ID);
        const disbandRoom = vi
            .fn<TLfgUseCases["disbandRoom"]>()
            .mockResolvedValue({ kind: ELfgResultKind.ROOM_NOT_FOUND, value: { code: ROOM_CODE } });
        const { channelFetch, interaction, reply } = getInteractionFixture();

        await runCommand({ useCases: { admin: { getGuildConfig }, lfg: { disbandRoom } } }, interaction);

        expect(reply).toHaveBeenCalledWith(expect.objectContaining({ flags: [MessageFlags.Ephemeral] }));
        expect(channelFetch).not.toHaveBeenCalled();
    });
});
