import type { ELfgResultKind } from "../../../../../../application/lfg/types.ts";
import type { TLfgCaseArg } from "../applicationResult.types.ts";
import { userMention } from "discord.js";
import { createPositiveMessage } from "../../../../message.ts";
import formatRoomCode from "../../formatRoomCode.ts";

export default function roomDisbanded(arg: TLfgCaseArg<ELfgResultKind.ROOM_DISBANDED>) {
    return createPositiveMessage({
        embed: {
            description: `${userMention(arg.callerId)} disbanded ${formatRoomCode(arg.result.value.code)}.`,
        },
    });
}
