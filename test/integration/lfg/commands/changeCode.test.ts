import { describe, expect, test, vi } from "vitest";
import type { TLfgUseCases } from "../../../../src/application/lfg/useCases.types.ts";
import { ELfgResultKind } from "../../../../src/application/lfg/types.ts";
import { COMMAND_CONFIGS } from "../../../../src/composition/presentation/commands.ts";
import compileTestCommand from "../../commands/compileTestCommand.ts";
import { ECommandKind } from "../../../../src/composition/presentation/commands/kinds.ts";
import type { TLfgPresentationResult } from "../../../../src/presentation/discord/commands/types/lfg.types.ts";
import {
    GUILD_ID,
    USER_ID,
    ROOM_CODE,
    OTHER_CHANNEL_ID,
    getInteractionFixture,
    getGuildConfigFixture,
} from "./fixtures.ts";

const runCommand = compileTestCommand(COMMAND_CONFIGS[ECommandKind.LFG_CHANGE_CODE]);

describe("/lfg change-code", () => {
    test("changes the owned room code", async () => {
        const result = {
            kind: ELfgResultKind.ROOM_CODE_CHANGED,
            value: {
                oldCode: "old",
                newCode: ROOM_CODE,
            },
        } satisfies TLfgPresentationResult;
        const useCases = getGuildConfigFixture(null);
        const { interaction } = getInteractionFixture({
            channelId: OTHER_CHANNEL_ID,
        });

        const changeOwnedRoomCode = vi.fn<TLfgUseCases["changeOwnedRoomCode"]>().mockResolvedValue(result);
        await runCommand({ useCases: { ...useCases, lfg: { changeOwnedRoomCode } } }, interaction);

        expect(changeOwnedRoomCode).toHaveBeenCalledWith({
            guildId: GUILD_ID,
            owner: { id: USER_ID },
            newCode: ROOM_CODE,
        });
    });
});
