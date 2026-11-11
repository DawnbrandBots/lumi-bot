import type { ELfgResultKind } from "../../../../../application/lfg/types.ts";
import type { TLfgCaseArg } from "../mapLfgResultToMessageBase.types.ts";
import { createPositiveMessage } from "../../../../../presentation/discord/message.ts";
import { userMention } from "discord.js";
import { ELfgPlayerRemovalKind } from "../../../../../domain/lfg/models/playerRemoval.types.ts";
import formatRoomCode from "../formatRoomCode.ts";

export default function mapPlayerKicked(arg: TLfgCaseArg<ELfgResultKind.PLAYER_KICKED>) {
    const removalResult = arg.result.value.removalResult;
    const removalDescription =
        removalResult.kind === ELfgPlayerRemovalKind.OWNERSHIP_TRANSFERRED
            ? ` Ownership transferred to ${userMention(removalResult.newOwnerId)}.`
            : removalResult.kind === ELfgPlayerRemovalKind.ROOM_DELETED
              ? " Room deleted."
              : "";
    return createPositiveMessage({
        embed: {
            description: `${userMention(arg.callerId)} kicked ${userMention(arg.result.value.targetId)} from ${formatRoomCode(arg.result.value.room.code)}.${removalDescription}`,
        },
    });
}
