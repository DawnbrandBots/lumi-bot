import type { ELfgResultKind } from "../../../../../application/lfg/types.ts";
import type { TLfgCaseArg } from "../mapLfgResultToMessageBase.types.ts";
import { createPositiveMessage } from "../../../../../presentation/discord/message.ts";
import { userMention } from "discord.js";
import { ELfgPlayerRemovalKind } from "../../../../../domain/lfg/models/playerRemoval.types.ts";
import formatRoomCode from "../formatRoomCode.ts";

export default function mapRoomJoined(arg: TLfgCaseArg<ELfgResultKind.ROOM_JOINED>) {
    const value = arg.result.value;
    const removalDescription =
        value.leftRoomCode && value.removalResult?.kind === ELfgPlayerRemovalKind.OWNERSHIP_TRANSFERRED
            ? ` Ownership of ${formatRoomCode(value.leftRoomCode)} transferred to ${userMention(value.removalResult.newOwnerId)}.`
            : value.leftRoomCode && value.removalResult?.kind === ELfgPlayerRemovalKind.ROOM_DELETED
              ? ` Room ${formatRoomCode(value.leftRoomCode)} deleted.`
              : "";
    const description =
        arg.callerId === value.userId
            ? `${userMention(value.userId)} joined room ${formatRoomCode(value.room.code)}.`
            : `${userMention(arg.callerId)} moved ${userMention(value.userId)} to room ${formatRoomCode(value.room.code)}.${removalDescription}`;
    return createPositiveMessage({
        embed: { description },
    });
}
