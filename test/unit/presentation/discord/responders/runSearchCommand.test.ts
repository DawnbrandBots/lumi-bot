import { MessageFlags, type InteractionReplyOptions } from "discord.js";
import { expect, test, vi } from "vitest";
import { ESearchResultKind } from "../../../../../src/application/search/types.ts";
import { ESearchCommandResultKind } from "../../../../../src/presentation/discord/commands/search/types.ts";
import runSearchCommand from "../../../../../src/presentation/discord/responders/runSearchCommand.ts";

test("responds privately to an unsuccessful private search", async () => {
    const handler = runSearchCommand(() => ({
        kind: ESearchCommandResultKind.APPLICATION_RESULT,
        result: { kind: ESearchResultKind.NO_RESULT },
        showResponse: false,
    }));
    const reply = vi.fn<(message: InteractionReplyOptions) => void>();
    const followUp = vi.fn();
    await handler({} as Parameters<typeof handler>[0], {
        interaction: { reply, followUp } as unknown as Parameters<typeof handler>[1]["interaction"],
        options: { terms: "missing", show_response: null },
    });

    expect(reply).toHaveBeenCalledOnce();
    expect(reply.mock.calls[0]?.[0].flags).toContain(MessageFlags.Ephemeral);
    expect(followUp).not.toHaveBeenCalled();
});
