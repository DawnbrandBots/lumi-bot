import { expect, test } from "vitest";
import { COMMAND_DEFINITIONS, ECommand } from "../../../../../src/composition/presentation/commandDefinitions.ts";
import compileCommandDefinition from "../../../../../src/composition/presentation/compileCommandTree/compileCommandDefinition.ts";

export const cases = [
    {
        name: "compiles a constant definition to a handler",
        input: COMMAND_DEFINITIONS[ECommand.LINKS],
        expected: { kind: "LINKS" },
    },
] as const;

test.each(cases)("$name", (entry) => {
    expect(compileCommandDefinition(entry.input)()).toEqual(entry.expected);
});
