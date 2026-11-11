import type { ELfgResultKind } from "../../../../../application/lfg/types.ts";
import type { TLfgCaseArg } from "../mapLfgResultToMessageBase.types.ts";
import { createNegativeMessage } from "../../../../../presentation/discord/message.ts";
import formatRoomCode from "../formatRoomCode.ts";

export default function mapRoomNotFound(arg: TLfgCaseArg<ELfgResultKind.ROOM_NOT_FOUND>) {
    return createNegativeMessage({
        embed: {
            description: !arg.result.value.code
                ? "This room no longer exists."
                : `Room ${formatRoomCode(arg.result.value.code)} does not exist.`,
        },
    });
}
