import type { ChatInputCommandInteraction, InteractionReplyOptions } from "discord.js";
import { SHOW_RESPONSE_OPTION_NAME } from "../../commands/constants.ts";
import type { TResponsePlan } from "../types.ts";
import withEphemeralReply from "../withEphemeralReply.ts";

export default function planPublicResponse<Outcome>(
    mapOutcome: (outcome: Outcome) => {
        readonly reply: InteractionReplyOptions;
        readonly followUps?: readonly InteractionReplyOptions[];
    },
) {
    return (arg: { readonly outcome: Outcome; readonly interaction: ChatInputCommandInteraction }): TResponsePlan => {
        const { reply, followUps = [] } = mapOutcome(arg.outcome);
        const showResponse = arg.interaction.options.getBoolean(SHOW_RESPONSE_OPTION_NAME, false);
        return {
            replies: showResponse
                ? [reply, ...followUps]
                : [withEphemeralReply(reply), ...followUps.map(withEphemeralReply)],
        };
    };
}
