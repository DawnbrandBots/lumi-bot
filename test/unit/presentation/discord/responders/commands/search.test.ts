import { MessageFlags, type InteractionReplyOptions } from "discord.js";
import { expect, test, vi } from "vitest";
import { ESearchResultKind } from "../../../../../../src/application/search/types.ts";
import { ESearchCommandResultKind } from "../../../../../../src/presentation/discord/commands/search/types.ts";
import searchResponder from "../../../../../../src/presentation/discord/responders/commands/search.ts";

test("responds privately to an unsuccessful private search", async () => {
    const outcome = {
        kind: ESearchCommandResultKind.APPLICATION_RESULT,
        result: { kind: ESearchResultKind.NO_RESULT },
        showResponse: false,
    } as const;
    const reply = vi.fn<(message: InteractionReplyOptions) => void>();
    const followUp = vi.fn();
    await searchResponder({
        dependencies: {} as Parameters<typeof searchResponder>[0]["dependencies"],
        interaction: { reply, followUp } as unknown as Parameters<typeof searchResponder>[0]["interaction"],
        outcome,
    });

    expect(reply).toHaveBeenCalledOnce();
    expect(reply.mock.calls[0]?.[0].flags).toContain(MessageFlags.Ephemeral);
    expect(followUp).not.toHaveBeenCalled();
});
