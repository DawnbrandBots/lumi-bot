import { expect, test } from "vitest";
import {
    COMMAND_DEFINITIONS,
    ECommand,
    ECommandHandlingKind,
} from "../../../../src/composition/presentation/commandDefinitions.ts";
import compileCommandTree from "../../../../src/composition/presentation/compileCommandTree.ts";

const missing = { ...COMMAND_DEFINITIONS };
Reflect.deleteProperty(missing, ECommand.LINKS);

const duplicate = { ...COMMAND_DEFINITIONS, [ECommand.LFG_HELP]: COMMAND_DEFINITIONS[ECommand.LFG_KICK] };
const extra = Object.defineProperty({ ...COMMAND_DEFINITIONS }, "extra", {
    enumerable: true,
    value: { route: ["unknown"], handling: { kind: ECommandHandlingKind.CONST, value: { kind: "EXTRA" } } },
});

export const cases = [
    {
        name: "rejects a registration without a definition",
        input: () => compileCommandTree(missing),
        expected: "Missing command config for /links.",
    },
    {
        name: "rejects two definitions for the same route",
        input: () => compileCommandTree(duplicate),
        expected: "Duplicate command config for /lfg kick.",
    },
    {
        name: "rejects a config for an unregistered route",
        input: () => compileCommandTree(extra),
        expected: "Command config for unregistered route /unknown.",
    },
] as const;

test.each(cases)("$name", (entry) => {
    expect(entry.input).toThrow(entry.expected);
});
