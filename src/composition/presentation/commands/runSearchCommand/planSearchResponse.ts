import type TSearchCommandResult from "../../../../presentation/discord/commands/search/result.ts";
import search from "../../../../presentation/discord/mappers/search.ts";
import type { TResponsePlan } from "../../../../presentation/discord/responders/responsePlan.ts";

export default function planSearchResponse(outcome: TSearchCommandResult): TResponsePlan {
    const messages = search(outcome);
    const visibility = outcome.showResponse ? "public" : "private";
    return {
        reply: { message: messages.reply, visibility },
        followUps: messages.followUps?.map((message) => ({ message, visibility })),
    };
}
