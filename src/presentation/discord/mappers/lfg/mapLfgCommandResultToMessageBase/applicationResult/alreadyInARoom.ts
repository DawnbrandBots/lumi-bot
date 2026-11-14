import type { ELfgResultKind } from "../../../../../../application/lfg/types.ts";
import type { TLfgCaseArg } from "../applicationResult.types.ts";
import { createNegativeMessage } from "../../../../message.ts";
import { userMention } from "discord.js";

export default function alreadyInARoom(arg: TLfgCaseArg<ELfgResultKind.ALREADY_IN_A_ROOM>) {
    return createNegativeMessage({
        embed: {
            description:
                arg.callerId === arg.result.value.userId
                    ? "Leave your current room before creating a new one."
                    : `${userMention(arg.result.value.userId)} is already in a room.`,
        },
    });
}
