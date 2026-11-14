import type ELfgCommandResultKind from "../../../commands/lfg/resultKinds.ts";
import type { TLfgCommandCaseArg } from "../mapLfgCommandResultToMessageBase.types.ts";
import { type InteractionReplyOptions } from "discord.js";
import { channelMention, roleMention, userMention } from "discord.js";
import { createPositiveMessage } from "../../../../../presentation/discord/message.ts";
import { EMessageKind } from "../../../../../presentation/discord/message.types.ts";

export default function lfgRolePinged(arg: TLfgCommandCaseArg<ELfgCommandResultKind.LFG_ROLE_PINGED>) {
    if (arg.isPublic) {
        return {
            // TODO: may have to move the "kind" property elsewhere
            kind: EMessageKind.POSITIVE,
            content: `${roleMention(arg.result.value.roleId)} people, ${userMention(arg.result.value.userId)} is looking for a room!`,
            allowedMentions: { roles: [arg.result.value.roleId], users: [arg.result.value.userId] },
        };
    } else {
        return createPositiveMessage<InteractionReplyOptions>({
            embed: {
                description: `${roleMention(arg.result.value.roleId)} pinged in ${channelMention(arg.result.value.channelId)}.`,
            },
        });
    }
}
