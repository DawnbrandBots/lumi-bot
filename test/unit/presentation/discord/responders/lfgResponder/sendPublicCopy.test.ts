import { ChannelType } from "discord.js";
import { expect, test, vi } from "vitest";
import sendPublicCopy from "../../../../../../src/presentation/discord/responders/lfgResponder/sendPublicCopy.ts";

test("sends a public copy to the configured text channel", async () => {
    const message = { content: "Room created" };
    const send = vi.fn().mockResolvedValue(undefined);
    const fetch = vi.fn().mockResolvedValue({ type: ChannelType.GuildText, send });

    await sendPublicCopy({
        interaction: {
            channelId: "current",
            user: { id: "user" },
            guild: { channels: { fetch } },
            reply: vi.fn().mockResolvedValue(undefined),
        },
        channelId: "configured",
        message,
    });

    expect(fetch).toHaveBeenCalledWith("configured");
    expect(send).toHaveBeenCalledWith(message);
});
