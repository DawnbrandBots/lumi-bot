import type { ELfgResultKind } from "../../../../../application/lfg/types.ts";
import type { TLfgCaseArg } from "../mapLfgResultToMessageBase.types.ts";
import { AMOUNT_OF_PLAYERS_IN_A_BATTLE } from "../../../../../domain/game/constants.ts";
import { createNegativeMessage } from "../../../../../presentation/discord/message.ts";
import formatRoomCode from "../formatRoomCode.ts";

export default function mapRoomIsFull(arg: TLfgCaseArg<ELfgResultKind.ROOM_IS_FULL>) {
    return createNegativeMessage({
        embed: {
            description: `Room ${formatRoomCode(arg.result.value.code)} already has ${AMOUNT_OF_PLAYERS_IN_A_BATTLE} players.`,
        },
    });
}
