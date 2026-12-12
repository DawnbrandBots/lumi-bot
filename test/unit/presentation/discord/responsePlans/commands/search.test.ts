import { EUseCaseResultKind } from "../../../../../../src/application/useCaseResultKinds.ts";
import { MessageFlags } from "discord.js";
import { expect, test } from "vitest";
import { ESearchCommandResultKind } from "../../../../../../src/presentation/discord/commands/search/types.ts";
import searchPlanner from "../../../../../../src/presentation/discord/responsePlans/commands/search.ts";

test("plans a private reply for an unsuccessful private search", () => {
    const outcome = {
        kind: ESearchCommandResultKind.APPLICATION_RESULT,
        result: { kind: EUseCaseResultKind.SEARCH_NO_RESULT },
    } as const;
    const plan = searchPlanner({
        dependencies: {} as Parameters<typeof searchPlanner>[0]["dependencies"],
        interaction: {} as Parameters<typeof searchPlanner>[0]["interaction"],
        outcome,
        showResponse: false,
    });
    expect(plan.replies).toHaveLength(1);
    expect(plan.replies[0].flags).toContain(MessageFlags.Ephemeral);
});
