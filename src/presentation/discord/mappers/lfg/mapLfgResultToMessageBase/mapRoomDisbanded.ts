import type { ELfgResultKind } from "../../../../../application/lfg/types.ts";
import type { TLfgCaseArg } from "../mapLfgResultToMessageBase.types.ts";
import { userMention } from "discord.js";
import { createPositiveMessage } from "../../../../../presentation/discord/message.ts";
import formatRoomCode from "../formatRoomCode.ts";

export default function mapRoomDisbanded(arg: TLfgCaseArg<ELfgResultKind.ROOM_DISBANDED>) {
    return createPositiveMessage({
        embed: {
            description: `${userMention(arg.callerId)} disbanded ${formatRoomCode(arg.result.value.code)}.`,
        },
    });
}
