import type { ELfgResultKind } from "../../../../../application/lfg/types.ts";
import type { TLfgCaseArg } from "../mapLfgResultToMessageBase.types.ts";
import { roleMention, time } from "discord.js";
import { createNegativeMessage } from "../../../../../presentation/discord/message.ts";

export default function mapLfgRoleOnCooldown(arg: TLfgCaseArg<ELfgResultKind.LFG_ROLE_ON_COOLDOWN>) {
    return createNegativeMessage({
        embed: {
            description: `${roleMention(arg.result.value.roleId)} can be pinged again on ${time(arg.result.value.nextPingAt)}.`,
        },
    });
}
