import { ChannelType } from "discord.js";
import { expect, test, vi } from "vitest";
import executeResponsePlan from "../../../../../src/presentation/discord/responsePlans/executeResponsePlan.ts";
import type { TResponsePlan } from "../../../../../src/presentation/discord/responsePlans/types.ts";

export const cases = [
    {
        name: "sends in order and continues after a failed channel post",
        input: {
            replies: [{ content: "reply" }, { content: "follow-up" }],
            channelPosts: [
                { channelId: "first", message: { content: "failed" } },
                { channelId: "second", message: { content: "sent" } },
            ],
        },
        expected: ["reply", "follow-up", "failed", "sent"],
    },
] as const satisfies readonly {
    readonly name: string;
    readonly input: TResponsePlan;
    readonly expected: readonly string[];
}[];

test.each(cases)("$name", async (entry) => {
    const sent: string[] = [];
    const reply = (message: { content: string }) => sent.push(message.content);
    const send = vi
        .fn<(message: { content: string }) => Promise<void>>()
        .mockImplementationOnce((message) => {
            sent.push(message.content);
            return Promise.reject(new Error("Cannot send"));
        })
        .mockImplementationOnce((message) => {
            sent.push(message.content);
            return Promise.resolve();
        });
    const interaction = {
        reply,
        followUp: reply,
        guild: { channels: { fetch: () => ({ type: ChannelType.GuildText, send }) } },
    } as unknown as Parameters<typeof executeResponsePlan>[0]["interaction"];

    await executeResponsePlan({ interaction, plan: entry.input });
    expect(sent).toEqual(entry.expected);
});
