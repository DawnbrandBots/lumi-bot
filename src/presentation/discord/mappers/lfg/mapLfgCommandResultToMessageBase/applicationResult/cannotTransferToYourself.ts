import type { ELfgResultKind } from "../../../../../../application/lfg/types.ts";
import type { TLfgCaseArg } from "../applicationResult.types.ts";
import { createNegativeMessage } from "../../../../message.ts";
import { userMention } from "discord.js";
import formatRoomCode from "../../formatRoomCode.ts";

export default function cannotTransferToYourself(arg: TLfgCaseArg<ELfgResultKind.CANNOT_TRANSFER_TO_YOURSELF>) {
    return createNegativeMessage({
        embed: {
            description:
                arg.callerId === arg.result.value.userId
                    ? "Choose another player in your room."
                    : `${userMention(arg.result.value.userId)} already owns room ${formatRoomCode(arg.result.value.code)}.`,
        },
    });
}
