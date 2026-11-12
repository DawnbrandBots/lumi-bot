import { ChannelType, MessageFlags } from "discord.js";
import { describe, expect, test, vi } from "vitest";
import executeResponsePlan from "../../../../../src/presentation/discord/responders/executeResponsePlan.ts";

const privateMessage = { content: "private", flags: MessageFlags.IsComponentsV2 } as const;
const publicMessage = { content: "public" };

describe(executeResponsePlan.name, () => {
    test("replies before follow-ups and channel posts, preserving message flags", async () => {
        const calls: string[] = [];
        const reply = vi.fn().mockImplementation(() => {
            calls.push("reply");
            return Promise.resolve();
        });
        const followUp = vi.fn().mockImplementation(() => {
            calls.push("followUp");
            return Promise.resolve();
        });
        const send = vi.fn().mockImplementation(() => {
            calls.push("send");
            return Promise.resolve();
        });
        const fetch = vi.fn().mockResolvedValue({ type: ChannelType.GuildText, send });

        await executeResponsePlan({
            interaction: { reply, followUp, guild: { channels: { fetch } } },
            plan: {
                reply: { message: privateMessage, visibility: "private" },
                followUps: [{ message: publicMessage, visibility: "public" }],
                channelPosts: [{ channelId: "channel-1", message: publicMessage }],
            },
        });

        expect(calls).toEqual(["reply", "followUp", "send"]);
        expect(reply).toHaveBeenCalledWith({
            content: "private",
            flags: [MessageFlags.IsComponentsV2, MessageFlags.Ephemeral],
        });
        expect(followUp).toHaveBeenCalledWith(publicMessage);
        expect(fetch).toHaveBeenCalledWith("channel-1");
        expect(send).toHaveBeenCalledWith(publicMessage);
    });

    test("does not publish to a channel that is not a guild text channel", async () => {
        const send = vi.fn();
        const reply = vi.fn().mockResolvedValue(undefined);
        const fetch = vi.fn().mockResolvedValue({ type: ChannelType.GuildVoice, send });

        await executeResponsePlan({
            interaction: { reply, followUp: vi.fn(), guild: { channels: { fetch } } },
            plan: {
                reply: { message: publicMessage, visibility: "public" },
                channelPosts: [{ channelId: "channel-1", message: publicMessage }],
            },
        });

        expect(reply).toHaveBeenCalledWith(publicMessage);
        expect(send).not.toHaveBeenCalled();
    });

    test("keeps an existing ephemeral flag", async () => {
        const reply = vi.fn().mockResolvedValue(undefined);
        const message = { content: "private", flags: [MessageFlags.Ephemeral] as const };

        await executeResponsePlan({
            interaction: { reply, followUp: vi.fn() },
            plan: { reply: { message, visibility: "private" } },
        });

        expect(reply).toHaveBeenCalledWith(message);
    });

    test("keeps a successful reply when publishing a channel post fails", async () => {
        const reply = vi.fn().mockResolvedValue(undefined);
        const fetch = vi.fn().mockRejectedValue(new Error("unavailable"));

        await expect(
            executeResponsePlan({
                interaction: { reply, followUp: vi.fn(), guild: { channels: { fetch } } },
                plan: {
                    reply: { message: publicMessage, visibility: "public" },
                    channelPosts: [{ channelId: "channel-1", message: publicMessage }],
                },
            }),
        ).resolves.toBeUndefined();
        expect(reply).toHaveBeenCalledWith(publicMessage);
    });
});
