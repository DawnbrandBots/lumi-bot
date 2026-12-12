import { expect, test, vi } from "vitest";
import publicPlanner from "../../../../../../src/presentation/discord/responsePlans/commands/public.ts";

test("maps the tagged outcome into the mapped message", () => {
    const outcome = { kind: "HELP" };
    const message = { content: "Help" };
    const mapOutcomeToMessage = vi.fn(() => message);
    const handler = publicPlanner(mapOutcomeToMessage);
    const reply = vi.fn();
    const plan = handler({
        dependencies: {} as Parameters<typeof handler>[0]["dependencies"],
        interaction: { reply } as unknown as Parameters<typeof handler>[0]["interaction"],
        outcome,
        showResponse: false,
    });

    expect(mapOutcomeToMessage).toHaveBeenCalledExactlyOnceWith(outcome);
    expect(plan).toEqual({ replies: [message] });
});
