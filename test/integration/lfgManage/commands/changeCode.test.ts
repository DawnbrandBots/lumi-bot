import { MessageFlags, userMention } from "discord.js";
import { describe, expect, test, vi } from "vitest";
import type { TLfgUseCases } from "../../../../src/application/lfg/useCases.types.ts";
import { ELfgResultKind } from "../../../../src/application/lfg/types.ts";
import { COMMANDS } from "../../../../src/composition/presentation/commands.ts";
import { GUILD_ID, ADMIN_ID, ROOM_CODE, NEW_ROOM_CODE, getInteractionFixture, getGuildConfigMock } from "./fixtures.ts";

describe("/lfg-manage change-code", () => {
    test("handles change-code", async () => {
        const { interaction } = getInteractionFixture();
        const getGuildConfig = getGuildConfigMock();

        const changeRoomCode = vi.fn<TLfgUseCases["changeRoomCode"]>().mockResolvedValue({
            kind: ELfgResultKind.ROOM_CODE_CHANGED,
            value: {
                oldCode: ROOM_CODE,
                newCode: NEW_ROOM_CODE,
            },
        });
        const replies = await COMMANDS["lfg-manage"]["change-code"](
            { useCases: { admin: { getGuildConfig }, lfg: { changeRoomCode } } },
            interaction,
        );
        expect(changeRoomCode).toHaveBeenCalledWith({
            guildId: GUILD_ID,
            code: ROOM_CODE,
            newCode: NEW_ROOM_CODE,
        });
        expect(replies).toEqual([
            expect.objectContaining({
                flags: [MessageFlags.Ephemeral],
                embeds: [
                    expect.objectContaining({
                        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
                        description: expect.stringContaining(userMention(ADMIN_ID)),
                    }),
                ],
            }),
        ]);
    });
});
