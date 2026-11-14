import type ELfgCommandResultKind from "../../../commands/lfg/resultKinds.ts";
import type { TLfgCommandCaseArg } from "../mapLfgCommandResultToMessageBase.types.ts";
import { roleMention, time } from "discord.js";
import { createNegativeMessage } from "../../../../../presentation/discord/message.ts";

export default function lfgRoleOnCooldown(arg: TLfgCommandCaseArg<ELfgCommandResultKind.LFG_ROLE_ON_COOLDOWN>) {
    return createNegativeMessage({
        embed: {
            description: `${roleMention(arg.result.value.roleId)} can be pinged again on ${time(arg.result.value.nextPingAt)}.`,
        },
    });
}
