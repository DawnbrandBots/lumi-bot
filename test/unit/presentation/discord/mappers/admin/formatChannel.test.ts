import { expect, test } from "vitest";
import formatChannel from "../../../../../../src/presentation/discord/mappers/admin/formatChannel.ts";
import { ADMIN_LFG_CHANNEL_NO_VALUE } from "../../../../../../src/presentation/discord/commands/admin/constants.ts";

test.each([
    { channel: "channel", expected: "<#channel>" },
    { channel: null, expected: ADMIN_LFG_CHANNEL_NO_VALUE },
])("formats channel $channel", (arg) => {
    expect(formatChannel(arg.channel)).toBe(arg.expected);
});
