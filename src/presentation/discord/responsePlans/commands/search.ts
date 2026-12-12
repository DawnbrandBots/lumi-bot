import withVisibility from "../withVisibility.ts";
import { type ChatInputCommandInteraction } from "discord.js";
import type { TSearchCommandOutcome } from "../../commands/search/types.ts";
import type { TOutcomePlanner } from "../../commands/types.ts";
import mapSearchResultToMessages from "../../mappers/search.ts";

export default function search(
    arg: Parameters<TOutcomePlanner<ChatInputCommandInteraction, TSearchCommandOutcome>>[0],
) {
    const { reply, followUps } = mapSearchResultToMessages(arg.outcome.result);
    return {
        replies: [
            withVisibility({ message: reply, ephemeral: !arg.showResponse }),
            ...(followUps ?? []).map((message) => withVisibility({ message, ephemeral: !arg.showResponse })),
        ],
    } as const;
}
