import type { ELfgResultKind } from "../../../../../application/lfg/types.ts";
import type { TLfgCaseArg } from "../mapLfgResultToMessageBase.types.ts";
import { createNegativeMessage } from "../../../../../presentation/discord/message.ts";
import formatRoomCode from "../formatRoomCode.ts";

export default function mapRoomAlreadyExists(arg: TLfgCaseArg<ELfgResultKind.ROOM_ALREADY_EXISTS>) {
    return createNegativeMessage({
        embed: {
            description: `Room ${formatRoomCode(arg.result.value.code)} already exists.`,
        },
    });
}
