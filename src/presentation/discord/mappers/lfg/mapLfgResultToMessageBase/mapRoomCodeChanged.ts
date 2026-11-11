import type { ELfgResultKind } from "../../../../../application/lfg/types.ts";
import type { TLfgCaseArg } from "../mapLfgResultToMessageBase.types.ts";
import { createPositiveMessage } from "../../../../../presentation/discord/message.ts";
import { userMention } from "discord.js";
import formatRoomCode from "../formatRoomCode.ts";

export default function mapRoomCodeChanged(arg: TLfgCaseArg<ELfgResultKind.ROOM_CODE_CHANGED>) {
    return createPositiveMessage({
        embed: {
            description: `${userMention(arg.callerId)} changed room ${formatRoomCode(arg.result.value.oldCode)}'s code to ${formatRoomCode(arg.result.value.newCode)}.`,
        },
    });
}
