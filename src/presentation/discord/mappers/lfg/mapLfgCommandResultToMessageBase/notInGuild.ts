import { MessageFlags, type InteractionReplyOptions } from "discord.js";
import type ELfgCommandResultKind from "../../../commands/lfg/resultKinds.ts";
import type { TLfgCommandCaseArg } from "../mapLfgCommandResultToMessageBase.types.ts";
import { createNegativeMessage } from "../../../message.ts";

const DESCRIPTION = {
    lfg: "LFG is only available in servers.",
    lfgManage: "LFG management is only available in servers.",
};

export default function notInGuild(arg: TLfgCommandCaseArg<ELfgCommandResultKind.NOT_IN_GUILD>) {
    return createNegativeMessage<InteractionReplyOptions>({
        embed: { description: DESCRIPTION[arg.result.scope] },
        flags: MessageFlags.Ephemeral,
    });
}
