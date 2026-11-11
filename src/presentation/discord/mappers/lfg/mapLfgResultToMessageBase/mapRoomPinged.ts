import type { ELfgResultKind } from "../../../../../application/lfg/types.ts";
import type { TLfgCaseArg } from "../mapLfgResultToMessageBase.types.ts";
import { inlineCode, userMention } from "discord.js";
import { createPositiveMessage } from "../../../../../presentation/discord/message.ts";
import { EMessageKind } from "../../../../../presentation/discord/message.types.ts";

export default function mapRoomPinged(arg: TLfgCaseArg<ELfgResultKind.ROOM_PINGED>) {
    if (arg.isPublic) {
        return {
            kind: EMessageKind.POSITIVE,
            content: `${userMention(arg.callerId)} pinged room ${inlineCode(arg.result.value.room.code)}: ${arg.result.value.room.playerIds.map(userMention).join(" ")}.`,
            allowedMentions: { parse: [], users: [...arg.result.value.room.playerIds] },
        };
    }
    return createPositiveMessage({
        embed: { description: `Pinged ${inlineCode(arg.result.value.room.code)} players.` },
    });
}
