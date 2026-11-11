import type { ELfgResultKind } from "../../../../../application/lfg/types.ts";
import type { TLfgCaseArg } from "../mapLfgResultToMessageBase.types.ts";
import { createPositiveMessage } from "../../../../../presentation/discord/message.ts";
import { userMention } from "discord.js";
import formatRoomCode from "../formatRoomCode.ts";

export default function mapOwnershipTransferred(arg: TLfgCaseArg<ELfgResultKind.OWNERSHIP_TRANSFERRED>) {
    return createPositiveMessage({
        embed: {
            description: `${userMention(arg.callerId)} transferred ${formatRoomCode(arg.result.value.room.code)}'s ownership to ${userMention(arg.result.value.targetId)}.`,
        },
    });
}
