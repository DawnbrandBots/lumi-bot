import { expect, test } from "vitest";
import { EAdminCommandResultKind } from "../../../../../../src/presentation/discord/commands/admin/result.types.ts";
import { HANDLERS } from "../../../../../../src/presentation/discord/mappers/admin.ts";
import { CHANNEL_ID } from "./fixtures.ts";

export const cases = [
    {
        name: "maps LFG channel help",
        input: { kind: EAdminCommandResultKind.CHANNEL_HELP, channel: null },
    },
    {
        name: "shows the configured channel",
        input: { kind: EAdminCommandResultKind.CHANNEL_HELP, channel: CHANNEL_ID },
    },
] as const;

test.each(cases)("$name", ({ input }) => {
    expect(HANDLERS[EAdminCommandResultKind.CHANNEL_HELP](input)).toMatchSnapshot();
});
