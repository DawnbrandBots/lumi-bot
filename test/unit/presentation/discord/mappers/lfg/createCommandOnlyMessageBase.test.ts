import { describe, expect, test } from "vitest";
import createInvalidLfgSubcommandMessageBase from "../../../../../../src/presentation/discord/mappers/lfg/createInvalidLfgSubcommandMessageBase.ts";

describe("LFG command-only messages", () => {
    test("creates invalid subcommand message", () => {
        expect(createInvalidLfgSubcommandMessageBase()).toMatchSnapshot();
    });
});
