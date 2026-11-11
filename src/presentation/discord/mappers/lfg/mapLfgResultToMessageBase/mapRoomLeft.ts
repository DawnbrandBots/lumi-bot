import type { ELfgResultKind } from "../../../../../application/lfg/types.ts";
import type { TLfgCaseArg } from "../mapLfgResultToMessageBase.types.ts";
import { createPositiveMessage } from "../../../../../presentation/discord/message.ts";
import { userMention } from "discord.js";
import { ELfgPlayerRemovalKind } from "../../../../../domain/lfg/models/playerRemoval.types.ts";
import formatRoomCode from "../formatRoomCode.ts";

export default function mapRoomLeft(arg: TLfgCaseArg<ELfgResultKind.ROOM_LEFT>) {
    const value = arg.result.value;
    const removalDescription =
        value.kind === ELfgPlayerRemovalKind.OWNERSHIP_TRANSFERRED
            ? ` Ownership transferred to ${userMention(value.newOwnerId)}`
            : value.kind === ELfgPlayerRemovalKind.ROOM_DELETED
              ? " Room deleted."
              : "";
    return createPositiveMessage({
        embed: {
            description: `${userMention(value.userId)} left ${formatRoomCode(value.code)}.${removalDescription}`,
        },
    });
}
