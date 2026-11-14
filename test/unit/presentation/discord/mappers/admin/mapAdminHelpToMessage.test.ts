import { describe, expect, test } from "vitest";
import channelHelp from "../../../../../../src/presentation/discord/mappers/admin/channelHelp.ts";
import roleHelp from "../../../../../../src/presentation/discord/mappers/admin/roleHelp.ts";
import cooldownHelp from "../../../../../../src/presentation/discord/mappers/admin/cooldownHelp.ts";

describe("admin help messages", () => {
    test("maps LFG channel help", () => {
        expect(channelHelp({ channel: null })).toMatchSnapshot();
    });

    test("maps LFG role ping cooldown help", () => {
        expect(cooldownHelp({ minutes: 45 })).toMatchSnapshot();
    });

    test("maps LFG role help", () => {
        expect(roleHelp({ roles: [] })).toMatchSnapshot();
    });
});
