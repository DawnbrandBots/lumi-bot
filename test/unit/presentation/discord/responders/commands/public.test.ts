import { expect, test, vi } from "vitest";
import publicResponder from "../../../../../../src/presentation/discord/responders/commands/public.ts";

test("maps the tagged outcome and replies with the mapped message", async () => {
    const outcome = { kind: "HELP" };
    const message = { content: "Help" };
    const mapOutcomeToMessage = vi.fn(() => message);
    const handler = publicResponder(mapOutcomeToMessage);
    const reply = vi.fn();
    await handler({
        dependencies: {} as Parameters<typeof handler>[0]["dependencies"],
        interaction: { reply } as unknown as Parameters<typeof handler>[0]["interaction"],
        outcome,
    });

    expect(mapOutcomeToMessage).toHaveBeenCalledExactlyOnceWith(outcome);
    expect(reply).toHaveBeenCalledExactlyOnceWith(message);
});
