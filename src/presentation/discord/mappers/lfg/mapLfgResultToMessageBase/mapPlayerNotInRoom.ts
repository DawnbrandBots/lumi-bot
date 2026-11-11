import type { ELfgResultKind } from "../../../../../application/lfg/types.ts";
import type { TLfgCaseArg } from "../mapLfgResultToMessageBase.types.ts";
import { createNegativeMessage } from "../../../../../presentation/discord/message.ts";
import { userMention } from "discord.js";
import formatRoomCode from "../formatRoomCode.ts";

export default function mapPlayerNotInRoom(arg: TLfgCaseArg<ELfgResultKind.PLAYER_NOT_IN_ROOM>) {
    return createNegativeMessage({
        embed: {
            description:
                arg.callerId === arg.result.value.ownerId
                    ? `${userMention(arg.result.value.targetId)} is not in your room.`
                    : `${userMention(arg.result.value.targetId)} is not in room ${formatRoomCode(arg.result.value.code)}.`,
        },
    });
}
