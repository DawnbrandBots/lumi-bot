import type { ELfgResultKind } from "../../../../../application/lfg/types.ts";
import type { TLfgCaseArg } from "../mapLfgResultToMessageBase.types.ts";
import { createNegativeMessage } from "../../../../../presentation/discord/message.ts";
import { userMention } from "discord.js";
import formatRoomCode from "../formatRoomCode.ts";

export default function mapAlreadyInTargetRoom(arg: TLfgCaseArg<ELfgResultKind.ALREADY_IN_TARGET_ROOM>) {
    return createNegativeMessage({
        embed: {
            description:
                arg.callerId === arg.result.value.userId
                    ? `You are already in room ${formatRoomCode(arg.result.value.room.code)}.`
                    : `${userMention(arg.result.value.userId)} is already in room ${formatRoomCode(arg.result.value.room.code)}.`,
        },
    });
}
