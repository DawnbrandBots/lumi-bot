import type { ChatInputCommandInteraction } from "discord.js";
import { expect, test, vi } from "vitest";
import type { TResponsePlan } from "../../../../../src/presentation/discord/responsePlans/types.ts";
import executeResponsePlan from "../../../../../src/presentation/discord/responsePlans/executeResponsePlan.ts";

export const cases = [
    {
        name: "awaits the initial reply before sending follow-ups in order",
        input: [{ content: "first" }, { content: "second" }, { content: "third" }],
        expected: ["reply first", "follow-up second", "follow-up third"],
    },
] as const satisfies readonly { name: string; input: TResponsePlan["replies"]; expected: readonly string[] }[];

test.each(cases)("$name", async ({ input, expected }) => {
    const sent: string[] = [];
    const replyCompleted = Promise.withResolvers<void>();
    const firstFollowUpStarted = Promise.withResolvers<void>();
    const firstFollowUpCompleted = Promise.withResolvers<void>();
    const reply = vi.fn(async ({ content }: { content: string }) => {
        await replyCompleted.promise;
        sent.push(`reply ${content}`);
    });
    const followUp = vi.fn(({ content }: { content: string }) => {
        sent.push(`follow-up ${content}`);
        return Promise.resolve();
    });
    followUp.mockImplementationOnce(async ({ content }) => {
        firstFollowUpStarted.resolve();
        await firstFollowUpCompleted.promise;
        sent.push(`follow-up ${content}`);
    });
    const interaction = { reply, followUp, guild: null } as unknown as ChatInputCommandInteraction;

    const execution = executeResponsePlan({ interaction, plan: { replies: input } });
    await Promise.resolve();
    expect(followUp).not.toHaveBeenCalled();
    replyCompleted.resolve();
    await firstFollowUpStarted.promise;
    expect(followUp).toHaveBeenCalledTimes(1);
    firstFollowUpCompleted.resolve();
    await execution;

    expect(sent).toEqual(expected);
});
