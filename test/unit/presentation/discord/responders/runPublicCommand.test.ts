import { expect, test, vi } from "vitest";
import runPublicCommand from "../../../../../src/presentation/discord/responders/runPublicCommand.ts";

test("maps the tagged outcome and replies with the mapped message", async () => {
    const outcome = { kind: "HELP" };
    const message = { content: "Help" };
    const mapOutcomeToMessage = vi.fn(() => message);
    const handler = runPublicCommand({ command: () => outcome, mapOutcomeToMessage });
    const reply = vi.fn();
    await handler({} as Parameters<typeof handler>[0], {
        interaction: { reply } as unknown as Parameters<typeof handler>[1]["interaction"],
        options: {},
    });

    expect(mapOutcomeToMessage).toHaveBeenCalledExactlyOnceWith(outcome);
    expect(reply).toHaveBeenCalledExactlyOnceWith(message);
});
