import type { ELfgResultKind } from "../../../../../../application/lfg/types.ts";
import type { TLfgCaseArg } from "../applicationResult.types.ts";
import { createNegativeMessage } from "../../../../message.ts";
import formatRoomCode from "../../formatRoomCode.ts";

export default function roomNotFound(arg: TLfgCaseArg<ELfgResultKind.ROOM_NOT_FOUND>) {
    return createNegativeMessage({
        embed: {
            description: !arg.result.value.code
                ? "This room no longer exists."
                : `Room ${formatRoomCode(arg.result.value.code)} does not exist.`,
        },
    });
}
